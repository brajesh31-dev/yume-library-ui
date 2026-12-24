export type ControlId = "a" | "b";
export type OutputId = "paper-ribbon-comparison" | "result" | "status" | "story-line" | "summary";
export type ComponentSlug = "paper-ribbon-comparison";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
