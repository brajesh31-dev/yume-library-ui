export type ControlId = "height" | "rotate" | "width";
export type OutputId = "archive-label-plate-fit" | "result" | "status" | "story-line" | "summary";
export type ComponentSlug = "archive-label-plate-fit";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
