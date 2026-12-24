export type ControlId = "mix";
export type OutputId = "rgb" | "spine-ink-sample" | "status" | "story-line" | "summary";
export type ComponentSlug = "spine-ink-sample";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
