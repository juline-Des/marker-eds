"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Button } from "@/components/eds/button";
import { Divider } from "@/components/eds/divider";
import { Input } from "@/components/eds/input";
import { Text } from "@/components/eds/typography";
import { edsIconUrl } from "@/lib/crypto-icon-url";
import "@/styles/cregis-earn-page.css";

/** 默认展示内容对齐 HP 完整内容图；样式对齐 Figma `437:6026`。 */
const DETAIL = {
  title: "USDT Fixed Savings",
  coin: "USDT",
  apy: "13.06%",
  baseApy: "11.00%",
  bonusApy: "2.06%",
  lockDays: "60天",
  repay: "到期还本付息",
  minAmount: "10.00 USDT",
  maxAmount: "50,000.00 USDT",
  remaining: "100,912.00 USDT",
  wallet: "MetaMask",
  chain: "TRC20",
  address: "TXHXzH5w7UhYEXSUg1sZoDUuknjwPi9Pic",
  available: "10,230.33 USDT",
  amountPlaceholder: "10.00 - 50000.00",
} as const;

const WALLETS = ["MetaMask", "WalletConnect", "Coinbase Wallet"] as const;
const CHAINS = ["TRC20", "ERC20", "BEP20"] as const;
const ADDRESSES = [
  "TXHXzH5w7UhYEXSUg1sZoDUuknjwPi9Pic",
  "THhnteQcMJD6hyX6E8AFqtUckJP5ootpeq",
  "TXHXzH5w7UhYEXSUg1sZoDUuknjwPi9Pic",
] as const;

const TIMELINE = [
  { date: "2027-03-12", label: "申购日" },
  { date: "2027-03-14", label: "起息日" },
  { date: "2027-03-21", label: "到期日" },
  { date: "2027-03-22", label: "回款日" },
] as const;

const NOTES = [
  "每日持仓收益 = 申购金额 × APY ÷ 365，数据截取至小数点后 2 位。",
  "持仓总收益 = 每日持仓收益累加之和。",
  "申购后不可撤销，到期后本息会发放到回款地址中。",
  "请使用未被污染的地址接收回款，妥善保管私钥，防止回款资金被冻结/丢失。",
] as const;

const FOOTER =
  "本服务由我们在科摩罗联盟昂儒昂岛（\"昂儒昂岛\"）的许可实体Cregis Financial Services Limited提供，服务的提供受昂儒昂岛法律的管辖。";

const MIN_AMOUNT = 10;
const BELOW_MIN_TIP = "低于单笔起投金额";
const SAMPLE_TIP =
  "示例时间仅供参考，理财订单的实际生命周期，以订单完成签名资金转账成功时刻核算。";
const REINVEST_TIP = "到期本息自动申购";

function parseAmount(raw: string) {
  const trimmed = raw.trim();
  if (!/^\d+(\.\d+)?$/.test(trimmed)) return null;
  const value = Number(trimmed);
  return Number.isFinite(value) ? value : null;
}

const APY_RATE = Number(DETAIL.apy.replace("%", "")) / 100;
const LOCK_DAYS = Number(DETAIL.lockDays.replace("天", ""));

/** 数据截取至小数点后 2 位。 */
function truncTo2(value: number) {
  return Math.trunc(value * 100 + 1e-8) / 100;
}

/**
 * 预估收益按页内说明：
 * 每日持仓收益 = 申购金额 × APY ÷ 365，截取至小数点后 2 位；
 * 持仓总收益 = 每日持仓收益 × 锁仓天数。
 */
function estimateYield(amount: number) {
  const daily = truncTo2((amount * APY_RATE) / 365);
  return truncTo2(daily * LOCK_DAYS);
}

function formatYield(amount: number | null) {
  if (amount === null || amount <= 0) return null;
  const value = estimateYield(amount);
  return `${value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} ${DETAIL.coin}`;
}

function InfoIcon() {
  return (
    <svg
      className="cregis-earn-product-detail__info"
      viewBox="0 0 32 32"
      width={12}
      height={12}
      fill="none"
      aria-hidden
      data-name="eds-information"
    >
      <path
        d="M16 22.2308V14.9615M16 9.5V11M29.5 16C29.5 23.4558 23.4558 29.5 16 29.5C8.54416 29.5 2.5 23.4558 2.5 16C2.5 8.54416 8.54416 2.5 16 2.5C23.4558 2.5 29.5 8.54416 29.5 16Z"
        stroke="#020304"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function InfoNote({ text }: { text: string }) {
  const anchorRef = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ top: 0, left: 0 });

  const show = () => {
    const node = anchorRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const width = Math.min(320, window.innerWidth - 16);
    const left = Math.min(Math.max(8, rect.left), window.innerWidth - width - 8);
    setPos({ top: rect.bottom + 6, left });
    setOpen(true);
  };

  return (
    <span
      ref={anchorRef}
      className="cregis-earn-product-detail__info-note"
      onMouseEnter={show}
      onMouseLeave={() => setOpen(false)}
    >
      <InfoIcon />
      {open
        ? createPortal(
            <div
              className="cregis-earn-product-detail__note-tip"
              data-name="Tooltip"
              role="tooltip"
              style={{ top: pos.top, left: pos.left }}
            >
              {text}
            </div>,
            document.body,
          )
        : null}
    </span>
  );
}

function DetailRow({
  label,
  value,
  valueTone,
}: {
  label: string;
  value: string;
  valueTone?: "brand";
}) {
  return (
    <div className="cregis-earn-product-detail__row" data-name="内容">
      <Text variant="body-sm" muted className="cregis-earn-product-detail__label">
        {label}
      </Text>
      <Text
        variant="body-sm"
        className={`cregis-earn-product-detail__value${
          valueTone === "brand" ? " cregis-earn-product-detail__value--brand" : ""
        }`}
      >
        {value}
      </Text>
    </div>
  );
}

function ProductTitle({ title }: { title: string }) {
  const textRef = useRef<HTMLSpanElement>(null);
  const [overflow, setOverflow] = useState(false);
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ top: 0, left: 0 });

  useEffect(() => {
    const node = textRef.current;
    if (!node) return;
    const measure = () => setOverflow(node.scrollWidth > node.clientWidth + 1);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [title]);

  const showPopup = () => {
    const node = textRef.current;
    if (!node || node.scrollWidth <= node.clientWidth + 1) return;
    const rect = node.getBoundingClientRect();
    const host = document
      .querySelector('[data-name="Layout@Cregis"]')
      ?.getBoundingClientRect();
    const leftBound = host ? host.left + 8 : 8;
    const rightBound = host ? host.right - 8 : window.innerWidth - 8;
    const maxWidth = Math.max(160, rightBound - leftBound);
    const estimated = Math.min(maxWidth, Math.ceil(node.scrollWidth) + 24);
    const left = Math.min(Math.max(rect.left, leftBound), rightBound - estimated);
    setPos({ top: rect.bottom + 4, left });
    setOpen(true);
  };

  return (
    <div className="cregis-earn-product-detail__title-wrap">
      <Text
        as="h1"
        variant="body-md-strong"
        className="cregis-earn-product-detail__title"
      >
        <span
          ref={textRef}
          className="cregis-earn-product-detail__title-text"
          onMouseEnter={showPopup}
          onMouseLeave={() => setOpen(false)}
        >
          {title}
        </span>
      </Text>
      {open
        ? createPortal(
            <div
              className="cregis-earn-product-detail__title-popup"
              data-name="Tooltip"
              role="tooltip"
              style={{ top: pos.top, left: pos.left }}
            >
              {title}
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}

function SelectMenu({
  options,
  searchable,
  query,
  onQuery,
  onPick,
}: {
  options: readonly string[];
  searchable?: boolean;
  query: string;
  onQuery: (value: string) => void;
  onPick: (value: string) => void;
}) {
  const visible = searchable
    ? options.filter((option) =>
        option.toLowerCase().includes(query.trim().toLowerCase()),
      )
    : options;

  return (
    <div className="cregis-earn-product-detail__menu" data-name="Flotation Search">
      {searchable ? (
        <label className="cregis-earn-product-detail__search">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt=""
            src={edsIconUrl("eds-search")}
            width={16}
            height={16}
            data-name="eds-search"
          />
          <input
            value={query}
            placeholder="搜索"
            onChange={(event) => onQuery(event.target.value)}
            aria-label="搜索"
          />
        </label>
      ) : null}
      <div className="cregis-earn-product-detail__menu-list">
        {visible.map((option, index) => (
          <button
            key={`${option}-${index}`}
            type="button"
            className="cregis-earn-product-detail__menu-item"
            onClick={() => onPick(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

export function EarnProductDetailPageSlot({
  onBack,
}: {
  onBack: () => void;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [amount, setAmount] = useState("");
  const [autoReinvest, setAutoReinvest] = useState(true);
  const [wallet, setWallet] = useState<string>(DETAIL.wallet);
  const [chain, setChain] = useState<string>(DETAIL.chain);
  const [address, setAddress] = useState<string>(DETAIL.address);
  const [openMenu, setOpenMenu] = useState<"wallet" | "chain" | "address" | null>(
    null,
  );
  const [walletQuery, setWalletQuery] = useState("");

  useEffect(() => {
    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("mousedown", onPointer);
    return () => document.removeEventListener("mousedown", onPointer);
  }, []);

  const toggle = (menu: "wallet" | "chain" | "address") => {
    setOpenMenu((current) => (current === menu ? null : menu));
    setWalletQuery("");
  };

  const amountValue = parseAmount(amount);
  const belowMin = amountValue !== null && amountValue < MIN_AMOUNT;
  const yieldText = formatYield(amountValue);

  return (
    <div
      ref={rootRef}
      className="cregis-earn-product-detail"
      data-name="Page Slot"
      data-figma-ref="437:6026"
    >
      <div className="cregis-earn-product-detail__header" data-name="标题栏">
        <button
          type="button"
          className="cregis-earn-product-detail__back"
          aria-label="返回理财产品"
          onClick={onBack}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt=""
            src={edsIconUrl("eds-arrow-left-mini-ios")}
            width={24}
            height={24}
            data-name="eds-arrow-left-mini-ios"
          />
        </button>
        <ProductTitle title={DETAIL.title} />
      </div>
      <Divider type="module" className="cregis-earn-product-detail__header-rule" />

      <div className="cregis-earn-product-detail__body">
        <section className="cregis-earn-product-detail__card" data-name="List">
          <div className="cregis-earn-product-detail__card-title" data-name="Title">
            <Text
              as="h2"
              variant="body-sm-strong"
              className="cregis-earn-product-detail__section-title"
            >
              产品详情
            </Text>
            <Divider type="module" />
          </div>
          <div className="cregis-earn-product-detail__facts">
            <DetailRow label="投资币种" value={DETAIL.coin} />
            <DetailRow label="年化收益率" value={DETAIL.apy} valueTone="brand" />
            <DetailRow label="基础收益率" value={DETAIL.baseApy} />
            <DetailRow label="加成收益率" value={DETAIL.bonusApy} />
            <DetailRow label="锁仓期限" value={DETAIL.lockDays} />
            <DetailRow label="回款方式" value={DETAIL.repay} />
            <DetailRow label="单笔起购额度" value={DETAIL.minAmount} />
            <DetailRow label="单笔申购上限" value={DETAIL.maxAmount} />
            <DetailRow label="产品剩余总额度" value={DETAIL.remaining} />
          </div>
          <div className="cregis-earn-product-detail__example">
            <span className="cregis-earn-product-detail__example-label">
              示例
              <InfoNote text={SAMPLE_TIP} />
            </span>
          </div>
          <div className="cregis-earn-product-detail__timeline" data-name="示例">
            {TIMELINE.map((step, index) => (
              <div key={step.label} className="cregis-earn-product-detail__step">
                {index > 0 ? (
                  <span className="cregis-earn-product-detail__step-arrow" aria-hidden>
                    →
                  </span>
                ) : null}
                <div className="cregis-earn-product-detail__step-copy">
                  <p className="cregis-earn-product-detail__step-date">{step.date}</p>
                  <p className="cregis-earn-product-detail__step-label">{step.label}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="cregis-earn-product-detail__card" data-name="List">
          <div className="cregis-earn-product-detail__card-title" data-name="Title">
            <Text
              as="h2"
              variant="body-sm-strong"
              className="cregis-earn-product-detail__section-title"
            >
              输入申购信息
            </Text>
            <Divider type="module" />
          </div>
          <div className="cregis-earn-product-detail__form">
            <div
              className="cregis-earn-product-detail__combo"
              data-name="Combo/Input Item"
            >
              <span className="cregis-earn-product-detail__combo-label">钱包</span>
              <div className="cregis-earn-product-detail__combo-field">
                <button
                  type="button"
                  className="cregis-earn-product-detail__select"
                  aria-expanded={openMenu === "wallet"}
                  onClick={() => toggle("wallet")}
                >
                  <span>{openMenu === "wallet" ? "请选择" : wallet}</span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    alt=""
                    src={edsIconUrl("eds-arrow-down-ios")}
                    width={16}
                    height={16}
                    data-name="eds-arrow-down-ios"
                  />
                </button>
                {openMenu === "wallet" ? (
                  <SelectMenu
                    options={WALLETS}
                    searchable
                    query={walletQuery}
                    onQuery={setWalletQuery}
                    onPick={(value) => {
                      setWallet(value);
                      setOpenMenu(null);
                    }}
                  />
                ) : null}
              </div>
            </div>

            <div
              className="cregis-earn-product-detail__combo"
              data-name="Combo/Input Item"
            >
              <span className="cregis-earn-product-detail__combo-label">地址</span>
              <div className="cregis-earn-product-detail__address">
                <div className="cregis-earn-product-detail__combo-field cregis-earn-product-detail__combo-field--chain">
                  <button
                    type="button"
                    className="cregis-earn-product-detail__select"
                    aria-expanded={openMenu === "chain"}
                    onClick={() => toggle("chain")}
                  >
                    <span>{openMenu === "chain" ? "请选择" : chain}</span>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      alt=""
                      src={edsIconUrl("eds-arrow-down-ios")}
                      width={16}
                      height={16}
                      data-name="eds-arrow-down-ios"
                    />
                  </button>
                  {openMenu === "chain" ? (
                    <SelectMenu
                      options={CHAINS}
                      query=""
                      onQuery={() => undefined}
                      onPick={(value) => {
                        setChain(value);
                        setOpenMenu(null);
                      }}
                    />
                  ) : null}
                </div>
                <div className="cregis-earn-product-detail__combo-field">
                  <button
                    type="button"
                    className="cregis-earn-product-detail__select"
                    aria-expanded={openMenu === "address"}
                    onClick={() => toggle("address")}
                  >
                    <span>{openMenu === "address" ? "请选择" : address}</span>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      alt=""
                      src={edsIconUrl("eds-arrow-down-ios")}
                      width={16}
                      height={16}
                      data-name="eds-arrow-down-ios"
                    />
                  </button>
                  {openMenu === "address" ? (
                    <SelectMenu
                      options={ADDRESSES}
                      query=""
                      onQuery={() => undefined}
                      onPick={(value) => {
                        setAddress(value);
                        setOpenMenu(null);
                      }}
                    />
                  ) : null}
                </div>
              </div>
            </div>

            <div className="cregis-earn-product-detail__combo">
              <div className="cregis-earn-product-detail__amount-head">
                <span className="cregis-earn-product-detail__combo-label">申购金额</span>
                <span className="cregis-earn-product-detail__available">
                  账户可用:
                  <span className="cregis-earn-product-detail__available-value">
                    {DETAIL.available}
                  </span>
                </span>
              </div>
              <Input
                size="md"
                unit={DETAIL.coin}
                placeholder={DETAIL.amountPlaceholder}
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                inputMode="decimal"
                widthMode="full"
                className={`cregis-earn-product-detail__amount${
                  belowMin ? " cregis-earn-product-detail__amount--error" : ""
                }`}
                aria-label="申购金额"
                aria-invalid={belowMin}
                aria-describedby={belowMin ? "earn-amount-error" : undefined}
              />
              {belowMin ? (
                <div
                  id="earn-amount-error"
                  className="cregis-earn-product-detail__amount-error"
                  data-name="Form Submission"
                >
                  <span
                    className="cregis-earn-product-detail__amount-error-icon"
                    data-name="eds-warning-fill"
                    aria-hidden
                  />
                  <span>{BELOW_MIN_TIP}</span>
                </div>
              ) : null}
            </div>

            <div className="cregis-earn-product-detail__yield">
              <span className="cregis-earn-product-detail__combo-label">预估收益</span>
              <span
                className={`cregis-earn-product-detail__yield-value${
                  yieldText ? " cregis-earn-product-detail__yield-value--brand" : ""
                }`}
              >
                {yieldText ?? "--"}
              </span>
            </div>

            <div className="cregis-earn-product-detail__reinvest">
              <span className="cregis-earn-product-detail__reinvest-label">
                自动复投
                <InfoNote text={REINVEST_TIP} />
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={autoReinvest}
                aria-label="自动复投"
                className={`cregis-earn-product-detail__switch${
                  autoReinvest ? " cregis-earn-product-detail__switch--on" : ""
                }`}
                data-name="Switch"
                onClick={() => setAutoReinvest((value) => !value)}
              >
                <span>{autoReinvest ? "开" : "关"}</span>
                <i />
              </button>
            </div>

            <Button
              tone="decor"
              variant="solid"
              size="md"
              className="cregis-earn-product-detail__submit"
              data-name="Decor"
              data-figma-variant="Style=Solid, Event=Default, Size=Md, Disable=No, Loading=No"
            >
              确认申购
            </Button>

            <ul className="cregis-earn-product-detail__notes">
              {NOTES.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      <p className="cregis-earn-product-detail__footer">{FOOTER}</p>
    </div>
  );
}
