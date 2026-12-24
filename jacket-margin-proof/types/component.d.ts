export type ControlId = "height" | "trim" | "width";
export type OutputId = "jacket-margin-proof" | "result" | "status" | "story-line" | "summary";
export type ComponentSlug = "jacket-margin-proof";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
