export type ControlId = "sheets" | "slots";
export type OutputId = "remain" | "repair-paper-stock" | "status" | "story-line" | "summary";
export type ComponentSlug = "repair-paper-stock";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
