export type ControlId = "book" | "checkout" | "date" | "days" | "download" | "undo";
export type OutputId = "count" | "form" | "loans" | "slips" | "speech" | "status";
export type ComponentSlug = "loan-desk";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
