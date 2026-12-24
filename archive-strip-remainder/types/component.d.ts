export type ControlId = "sheet" | "strip";
export type OutputId = "archive-strip-remainder" | "result" | "status" | "story-line" | "summary";
export type ComponentSlug = "archive-strip-remainder";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
