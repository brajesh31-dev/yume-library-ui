export type ControlId = "download" | "font" | "line" | "reset" | "size" | "theme" | "width";
export type OutputId = "desk" | "line-out" | "sheet" | "size-out" | "speech" | "status" | "text" | "theme-label" | "width-out";
export type ComponentSlug = "reading-desk";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
