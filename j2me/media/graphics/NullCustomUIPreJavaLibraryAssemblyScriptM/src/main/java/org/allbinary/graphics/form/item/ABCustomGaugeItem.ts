// Generated Code Do Not Modify
// package org.allbinary.graphics.form.item
// import org.allbinary.graphics.color.BasicColor
// import org.allbinary.graphics.color.BasicColorFactory
// import org.allbinary.logic.string.StringUtil

@global export class ABCustomGaugeItem extends ABCustomItem {

    jclassName(): string {
        return "org.allbinary.graphics.form.item.ABCustomGaugeItem";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ABCustomGaugeItem.jclinitDone) return;
        const jsaved = JThrowable.take(); ABCustomGaugeItem.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ABCustomGaugeItem.jclinitDone = true;
        ABCustomGaugeItem.jclinit_NULL_GAUGE_ITEM(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_GAUGE_ITEM: ABCustomGaugeItem | null = null;
    static get NULL_GAUGE_ITEM(): ABCustomGaugeItem | null {
        ABCustomGaugeItem.jclinit();
        return ABCustomGaugeItem.jv_NULL_GAUGE_ITEM;
    }
    static set NULL_GAUGE_ITEM(value: ABCustomGaugeItem | null) {
        ABCustomGaugeItem.jclinit();
        ABCustomGaugeItem.jv_NULL_GAUGE_ITEM = value;
    }
    static jclinit_NULL_GAUGE_ITEM(): void {
        ABCustomGaugeItem.jv_NULL_GAUGE_ITEM = new ABCustomGaugeItem().jinit_ABCustomGaugeItem_5(jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING, 1, 0, jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).BLACK, jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).WHITE);
    }
    

    jinit_ABCustomGaugeItem_5(label: string | null, maxValue: i32, initialValue: i32, backgroundBasicColor: BasicColor | null, foregroundBasicColor: BasicColor | null): ABCustomGaugeItem {
        if (JThrowable.pending !== null) return this;
        super.jinit_ABCustomItem_3(label, backgroundBasicColor, foregroundBasicColor);
        return this;
    }
}

