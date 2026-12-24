export type ControlId = "border-style" | "export" | "ink" | "motif" | "name" | "reset";
export type OutputId = "book" | "border" | "card" | "card-title" | "leaf" | "moon" | "motif-use" | "owner" | "press" | "speech" | "status";
export type ComponentSlug = "bookplate";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
