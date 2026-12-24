// Generated Code Do Not Modify
// package org.allbinary.graphics.form.item
// import javax.microedition.lcdui.Graphics
// import javax.microedition.lcdui.Screen
// import org.allbinary.graphics.color.BasicColor
// import org.allbinary.graphics.color.BasicColorFactory
// import org.allbinary.logic.NullUtil
// import org.allbinary.logic.string.StringUtil

@global export class ABCustomItem extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.form.item.ABCustomItem";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ABCustomItem.jclinitDone) return;
        const jsaved = JThrowable.take(); ABCustomItem.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ABCustomItem.jclinitDone = true;
        ABCustomItem.jclinit_NULL_CUSTOM_ITEM(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_CUSTOM_ITEM: Object | null = null;
    static get NULL_CUSTOM_ITEM(): Object | null {
        ABCustomItem.jclinit();
        return ABCustomItem.jv_NULL_CUSTOM_ITEM;
    }
    static set NULL_CUSTOM_ITEM(value: Object | null) {
        ABCustomItem.jclinit();
        ABCustomItem.jv_NULL_CUSTOM_ITEM = value;
    }
    static jclinit_NULL_CUSTOM_ITEM(): void {
        ABCustomItem.jv_NULL_CUSTOM_ITEM = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT;
    }
    

    static getNullInstance(): ABCustomItem | null {
        if (JThrowable.pending !== null) return null;
        if (ABCustomItem.NULL_CUSTOM_ITEM == changetype<Object | null>(jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT)) { if (JThrowable.pending !== null) return null;
            { const jt = new ABCustomItem().jinit_ABCustomItem_3(jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING, jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).BLACK, jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).WHITE); if (JThrowable.pending !== null) return null; ABCustomItem.NULL_CUSTOM_ITEM = jt; }; if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return changetype<ABCustomItem | null>(ABCustomItem.NULL_CUSTOM_ITEM);
    }
    

    jinit_ABCustomItem_3(label: string | null, backgroundBasicColor: BasicColor | null, foregroundBasicColor: BasicColor | null): ABCustomItem {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    setOwner(owner: Screen | null): void {
    }
    

    paintXY(graphics: Graphics | null, x: i32, y: i32): void {
    }
    

    paintUnselected(graphics: Graphics | null, x: i32, y: i32): void {
    }
    

    isFocusable(): bool {
        return false;
    }
    

    getLabel(): string | null {
        if (JThrowable.pending !== null) return null;
        return jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING;
    }
    

    setLabel(label: string | null): void {
    }
    

    getHeight(): i32 {
        return 0;
    }
    

    setHeight(height: i32): void {
    }
    

    getValue(): f32 {
        return (<f32>0.0);
    }
    

    setValue(value: f32): void {
    }
    

    getMinimumWidth(): i32 {
        return 0;
    }
    

    getMinimumHeight(): i32 {
        return 0;
    }
    

    preMeasurement(graphics: Graphics | null): void {
    }
}

