export type ControlId = "pages" | "per";
export type OutputId = "result" | "signature-sheet-count" | "status" | "story-line" | "summary";
export type ComponentSlug = "signature-sheet-count";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
