declare namespace n {
    let parameters: any;
}
declare namespace i {
    let parameters_1: any;
    export { parameters_1 as parameters };
}
declare namespace c {
    let parameters_2: any;
    export { parameters_2 as parameters };
}
declare const z: string[];
declare namespace T {
    export let title: string;
    export { S as component };
    export namespace parameters_3 {
        let layout: string;
        namespace docs {
            namespace description {
                let component: string;
            }
        }
    }
    export { parameters_3 as parameters };
    export let tags: string[];
}
declare function S(): any;
export { n as AllTokens, i as PrimaryColors, c as SemanticColorsOnly, z as __namedExportsOrder, T as default };
