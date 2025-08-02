declare namespace e {
    let parameters: any;
}
declare namespace o {
    let parameters_1: any;
    export { parameters_1 as parameters };
}
declare namespace t {
    let parameters_2: any;
    export { parameters_2 as parameters };
}
declare const y: string[];
declare namespace f {
    export let title: string;
    export { g as component };
    export namespace parameters_3 {
        let layout: string;
    }
    export { parameters_3 as parameters };
    export let tags: string[];
    export namespace argTypes {
        namespace text {
            let control: string;
            let description: string;
        }
    }
}
declare function g({ text: d }: {
    text: any;
}): any;
export { e as Primary, o as WithEmoji, t as WithLongText, y as __namedExportsOrder, f as default };
