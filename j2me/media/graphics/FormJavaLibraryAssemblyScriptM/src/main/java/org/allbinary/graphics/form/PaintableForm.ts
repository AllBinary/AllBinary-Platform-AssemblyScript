// Generated Code Do Not Modify
// package org.allbinary.graphics.form
// import org.allbinary.graphics.GPoint
// import org.allbinary.graphics.Rectangle
// import org.allbinary.graphics.RectangleFactory
// import org.allbinary.graphics.color.BasicColor
// import org.allbinary.graphics.color.BasicColorFactory
// import org.allbinary.graphics.displayable.CanvasStrings
// import org.allbinary.graphics.form.item.ABCustomItem
// import org.allbinary.logic.NullUtil
// import org.allbinary.logic.string.StringUtil

@global export class PaintableForm extends ABCustomForm {

    jclassName(): string {
        return "org.allbinary.graphics.form.PaintableForm";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (PaintableForm.jclinitDone) return;
        const jsaved = JThrowable.take(); PaintableForm.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        PaintableForm.jclinitDone = true;
        PaintableForm.jclinit_NULL_PAINTABLE_FORM(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_PAINTABLE_FORM: Object | null = null;
    static get NULL_PAINTABLE_FORM(): Object | null {
        PaintableForm.jclinit();
        return PaintableForm.jv_NULL_PAINTABLE_FORM;
    }
    static set NULL_PAINTABLE_FORM(value: Object | null) {
        PaintableForm.jclinit();
        PaintableForm.jv_NULL_PAINTABLE_FORM = value;
    }
    static jclinit_NULL_PAINTABLE_FORM(): void {
        PaintableForm.jv_NULL_PAINTABLE_FORM = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT;
    }
    canvasStrings: CanvasStrings | null = null;
    rectangle: Rectangle | null = null;
    x: i32 = 0;
    y: i32 = 0;
    formType: FormType | null = null;

    jfields_PaintableForm(): void {
    this.canvasStrings = CanvasStrings.getInstance();
    this.rectangle = RectangleFactory.SINGLETON;
    this.x = 0;
    this.y = 0;
    this.formType = jnp<FormTypeFactory | null>(FormTypeFactory.getInstance()).NULL_FORM_TYPE;
    }
    

    static getNullPaintableForm(): PaintableForm | null {
        if (JThrowable.pending !== null) return null;
        if (PaintableForm.NULL_PAINTABLE_FORM == changetype<Object | null>(jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT)) { if (JThrowable.pending !== null) return null;
            { const jt = new PaintableForm().jinit_PaintableForm_4(jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING, new StaticArray<ABCustomItem | null>(0), jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).BLACK, jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).WHITE); if (JThrowable.pending !== null) return null; PaintableForm.NULL_PAINTABLE_FORM = jt; }; if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return changetype<PaintableForm | null>(PaintableForm.NULL_PAINTABLE_FORM);
    }
    

    jinit_PaintableForm_4(title: string | null, items: StaticArray<ABCustomItem | null> | null, backgroundBasicColor: BasicColor | null, foregroundBasicColor: BasicColor | null): PaintableForm {
        if (JThrowable.pending !== null) return this;
        super.jinit_ABCustomForm_4(title, items, backgroundBasicColor, foregroundBasicColor);
        this.jfields_PaintableForm();
        this.setSelectedIndex(0); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    init(rectangle: Rectangle | null, formType: FormType | null): void {
        if (JThrowable.pending !== null) return;
        this.rectangle = rectangle;
        let point: GPoint | null = this.rectangle!.getPoint(); if (JThrowable.pending !== null) return;
        { const jt = point!.getX(); if (JThrowable.pending !== null) return; this.x = jt; }; if (JThrowable.pending !== null) return;
        { const jt = point!.getY(); if (JThrowable.pending !== null) return; this.y = jt; }; if (JThrowable.pending !== null) return;
        this.formType = formType;
    }
    

    getWidth(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.rectangle!.getWidth();
    }
}

