declare namespace o {
    let parameters: any;
}
declare const l: string[];
declare namespace p {
    export let title: string;
    export { s as component };
    export namespace parameters_1 {
        let layout: string;
        namespace docs {
            namespace description {
                let component: string;
            }
        }
    }
    export { parameters_1 as parameters };
    export let tags: string[];
}
declare function s(): any;
export { o as Default, l as __namedExportsOrder, p as default };
