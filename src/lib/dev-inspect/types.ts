export type InspectPropertyItem = {
  label: string;
  value: string;
  token: string | null;
  copyLine: string;
};

export type InspectCodeSection = {
  title: string;
  content: string;
};

export type ElementInspectInfo = {
  element: Element;
  label: string;
  propertyItems: InspectPropertyItem[];
  codeSections: InspectCodeSection[];
  rect: { width: number; height: number };
};

export type InspectCodeToken = {
  kind:
    | "plain"
    | "prop"
    | "punct"
    | "value"
    | "keyword"
    | "function"
    | "variable"
    | "string"
    | "comment";
  text: string;
};
