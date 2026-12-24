export type ControlId = "digits";
export type OutputId = "folio-digit-total" | "result" | "status" | "story-line" | "summary";
export type ComponentSlug = "folio-digit-total";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
