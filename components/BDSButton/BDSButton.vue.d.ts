import { ButtonProps } from './BDSButton.props';
declare var __VLS_10: {}, __VLS_12: {};
type __VLS_Slots = {} & {
    'icon-left'?: (props: typeof __VLS_10) => any;
} & {
    'icon-right'?: (props: typeof __VLS_12) => any;
};
declare const __VLS_base: import('vue').DefineComponent<ButtonProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    click: (event: MouseEvent) => any;
}, string, import('vue').PublicProps, Readonly<ButtonProps> & Readonly<{
    onClick?: ((event: MouseEvent) => any) | undefined;
}>, {
    variant: import('./BDSButton.props').ButtonVariant;
    size: import('./BDSButton.props').ButtonSize;
    type: "button" | "submit" | "reset";
    disabled: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
