export type ControlId = "book" | "cancel" | "download" | "page" | "save" | "search" | "text" | "undo";
export type OutputId = "count" | "entries" | "form" | "form-title" | "notes" | "speech" | "status";
export type ComponentSlug = "reading-notes";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
