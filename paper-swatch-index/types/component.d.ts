export type ControlId = "query" | "shade";
export type OutputId = "list" | "paper-swatch-index" | "status" | "story-line" | "summary";
export type ComponentSlug = "paper-swatch-index";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
