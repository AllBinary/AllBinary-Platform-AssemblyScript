/*
 *
 * AllBinary Open License Version 1
 * Copyright (c) 2011 AllBinary
 * 
 * By agreeing to this license you and any business entity you represent are
 * legally bound to the AllBinary Open License Version 1 legal agreement.
 * 
 * You may obtain the AllBinary Open License Version 1 legal agreement from
 * AllBinary or the root directory of AllBinary's AllBinary Platform repository.
 * 
 * Created By: Travis Berthelot
 *  
 */
// Generated Code Do Not Modify
// package org.allbinary.graphics.form
// import javax.microedition.lcdui.Graphics
// import org.allbinary.canvas.Processor
// import org.allbinary.graphics.Rectangle
// import org.allbinary.graphics.color.BasicColor
// import org.allbinary.graphics.font.MyFontProcessor
// import org.allbinary.graphics.font.UpdateMyFontInterface
// import org.allbinary.graphics.font.UpdateMyFontProcessor
// import org.allbinary.graphics.form.item.ABCustomItem

@global export class ScrollCurrentSelectionForm extends ScrollSelectionForm implements UpdateMyFontInterface {

    jclassName(): string {
        return "org.allbinary.graphics.form.ScrollCurrentSelectionForm";
    }
    moveForSmallScreen: bool = false;
    updateMyFontProcessor: MyFontProcessor | null = null;
    myFontProcessor: MyFontProcessor | null = null;
    processor: Processor | null = null;
    preItemIndexDx: ItemIndexDx | null = null;
    dx: i32 = 0;
    dy: i32 = 0;
    maxWidth: i32 = 0;

    jfields_ScrollCurrentSelectionForm(): void {
    
    this.updateMyFontProcessor = new UpdateMyFontProcessor().jinit_UpdateMyFontProcessor_1(this);
    this.myFontProcessor = this.updateMyFontProcessor;
    this.processor = Processor.getInstance();
    this.preItemIndexDx = ItemIndexDx.getInstance();
    this.dx = 0;
    this.dy = 0;
    this.maxWidth = 0;
    }
    

    jinit_ScrollCurrentSelectionForm_8(title: string | null, items: StaticArray<ABCustomItem | null> | null, formPaintableFactory: ItemPaintableFactory | null, border: i32, adjustedExtraBorder: i32, moveForSmallScreen: bool, backgroundBasicColor: BasicColor | null, foregroundBasicColor: BasicColor | null): ScrollCurrentSelectionForm {
        if (JThrowable.pending !== null) return this;
        super.jinit_ScrollSelectionForm_7(title, items, formPaintableFactory, border, adjustedExtraBorder, backgroundBasicColor, foregroundBasicColor);
        this.jfields_ScrollCurrentSelectionForm();
        this.moveForSmallScreen = moveForSmallScreen;
        return this;
    }
    

    init(rectangle: Rectangle | null, formType: FormType | null): void {
        if (JThrowable.pending !== null) return;
        super.init(rectangle, formType); if (JThrowable.pending !== null) return;
        let formTypeFactory: FormTypeFactory | null = FormTypeFactory.getInstance(); if (JThrowable.pending !== null) return;
        if (formType == formTypeFactory!.TEMP_HORIZONTAL_FORM) {
            { const jt = new TempHorizontalFormProcessor().jinit_TempHorizontalFormProcessor_1(this); if (JThrowable.pending !== null) return; this.processor = jt; }; if (JThrowable.pending !== null) return;
            { const jt = new TempHorizontalItemIndexDx().jinit_TempHorizontalItemIndexDx_1(this); if (JThrowable.pending !== null) return; this.preItemIndexDx = jt; }; if (JThrowable.pending !== null) return;
        } else if (formType == formTypeFactory!.HORIZONTAL_FORM) {
            { const jt = new HorizontalFormProcessor().jinit_HorizontalFormProcessor_1(this); if (JThrowable.pending !== null) return; this.processor = jt; }; if (JThrowable.pending !== null) return;
            { const jt = new HorizontalItemIndexDx().jinit_HorizontalItemIndexDx_1(this); if (JThrowable.pending !== null) return; this.preItemIndexDx = jt; }; if (JThrowable.pending !== null) return;
        } else if (formType == formTypeFactory!.VERTICAL_CENTER_FORM) {
            { const jt = new VerticalFormProcessor().jinit_VerticalFormProcessor_1(this); if (JThrowable.pending !== null) return; this.processor = jt; }; if (JThrowable.pending !== null) return;
            { const jt = new VerticalItemIndexDx().jinit_VerticalItemIndexDx_1(this); if (JThrowable.pending !== null) return; this.preItemIndexDx = jt; }; if (JThrowable.pending !== null) return;
        } else if (formType == formTypeFactory!.NULL_FORM_TYPE) {
        } else {
            this.logUtil!.putF(formTypeFactory!.UNK, this, this.commonStrings!.INIT); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.myFontProcessor = this.updateMyFontProcessor;
    }
    

    updateMeasurement(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        { const jt = MyFontProcessor.getInstance(); if (JThrowable.pending !== null) return; this.myFontProcessor = jt; }; if (JThrowable.pending !== null) return;
    }
    

    processTempHorizontalForm(): void {
        if (JThrowable.pending !== null) return;
        { const jt = this.x - 30 + (this.rectangle!.getWidth() >> 1); if (JThrowable.pending !== null) return; this.dx = jt; }; if (JThrowable.pending !== null) return;
        this.dy = this.y;
    }
    

    processHorizontalForm(): void {
        if (JThrowable.pending !== null) return;
        let size: i32 = this.size(); if (JThrowable.pending !== null) return;
        let totalWidth: i32 = 0;
        let item: ABCustomItem | null = null;
        for (let index: i32 = 0; index < size; index++) {
            { const jt = this.get(index); if (JThrowable.pending !== null) return; item = jt; }; if (JThrowable.pending !== null) return;
            { const jt = item!.getMinimumWidth() + this.border; if (JThrowable.pending !== null) return; totalWidth += jt; }; if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        { const jt = this.x + (this.rectangle!.getWidth() >> 1) - (totalWidth >> 1); if (JThrowable.pending !== null) return; this.dx = jt; }; if (JThrowable.pending !== null) return;
        { const jt = this.y + (this.rectangle!.getHeight() >> 1); if (JThrowable.pending !== null) return; this.dy = jt; }; if (JThrowable.pending !== null) return;
        if (this.moveForSmallScreen) {
            let maxTitleHeight: i32 = 175;
            if (this.dy < maxTitleHeight) {
                this.dy = maxTitleHeight;
            }
        }
    }
    

    processVerticalForm(): void {
        if (JThrowable.pending !== null) return;
        let totalHeight: i32 = 0;
        let size: i32 = this.size(); if (JThrowable.pending !== null) return;
        let item2: ABCustomItem | null = null;
        for (let index: i32 = 0; index < size; index++) {
            { const jt = this.get(index); if (JThrowable.pending !== null) return; item2 = jt; }; if (JThrowable.pending !== null) return;
            if (this.maxWidth < item2!.getMinimumWidth()) { if (JThrowable.pending !== null) return;
                { const jt = item2!.getMinimumWidth(); if (JThrowable.pending !== null) return; this.maxWidth = jt; }; if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            { const jt = item2!.getMinimumHeight() + this.border; if (JThrowable.pending !== null) return; totalHeight += jt; }; if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        { const jt = ((this.rectangle!.getWidth() - this.maxWidth) / 2); if (JThrowable.pending !== null) return; this.dx = jt; }; if (JThrowable.pending !== null) return;
        if (this.size() > 0) { if (JThrowable.pending !== null) return;
            { const jt = this.y + ((this.rectangle!.getHeight() - totalHeight) / 2); if (JThrowable.pending !== null) return; this.dy = jt; }; if (JThrowable.pending !== null) return;
            if (this.moveForSmallScreen) {
                let maxTitleHeight: i32 = 175;
                if (this.dy < maxTitleHeight) {
                    this.dy = maxTitleHeight;
                }
            }
        } else { if (JThrowable.pending !== null) return;
            this.dy = this.y;
        } if (JThrowable.pending !== null) return;
    }
    

    getXTempHorizontalForm(index: i32, item: ABCustomItem | null, dx: i32, dy: i32): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.getDiffX(item);
    }
    

    getXHorizontalForm(index: i32, item: ABCustomItem | null, dx: i32, dy: i32): i32 {
        return 0;
    }
    

    getXVerticalForm(index: i32, item: ABCustomItem | null, dx: i32, dy: i32): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.getDiffX(item) + this.halfBorder;
    }
    

    getDiffX(item: ABCustomItem | null): i32 {
        if (JThrowable.pending !== null) return 0;
        return ((this.maxWidth - item!.getMinimumWidth()) >> 1);
    }
    

    getDx(): i32 {
        return this.dx;
    }
    

    getDy(): i32 {
        return this.dy;
    }
    

    paint(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        do {
            jnn(this.processor).process(); if (JThrowable.pending !== null) break;
            let delta: i32 = 0;
            let deltaX: i32 = this.getDx(); if (JThrowable.pending !== null) break;
            let deltaY: i32 = this.getDy(); if (JThrowable.pending !== null) break;
            let size: i32 = this.size(); if (JThrowable.pending !== null) break;
            let formTypeFactory: FormTypeFactory | null = FormTypeFactory.getInstance(); if (JThrowable.pending !== null) break;
            let item: ABCustomItem | null = null;
            for (let index: i32 = 0; index < size; index++) {
                { const jt = this.get(index); if (JThrowable.pending !== null) break; item = jt; }; if (JThrowable.pending !== null) break;
                let diffX: i32 = jnn(this.preItemIndexDx).getDx(index, item, this.dx, this.dy); if (JThrowable.pending !== null) break;
                if (index == this.getSelectedIndex()) { if (JThrowable.pending !== null) break;
                    { const jt = this.paintItem(graphics, index, item, deltaX + diffX, deltaY); if (JThrowable.pending !== null) break; delta = jt; }; if (JThrowable.pending !== null) break;
                    jnn(this.paintable).paint(graphics, index, deltaX + diffX, deltaY); if (JThrowable.pending !== null) break;
                } else { if (JThrowable.pending !== null) break;
                    { const jt = this.paintUnselectedItem(graphics, index, item, deltaX + diffX, deltaY); if (JThrowable.pending !== null) break; delta = jt; }; if (JThrowable.pending !== null) break;
                    jnn(this.paintable).paint(graphics, index, deltaX + diffX, deltaY); if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
                if (this.formType == jnn(formTypeFactory).TEMP_HORIZONTAL_FORM) { if (JThrowable.pending !== null) break;
                } else { if (JThrowable.pending !== null) break; if (this.formType == jnn(formTypeFactory).HORIZONTAL_FORM) { if (JThrowable.pending !== null) break;
                    deltaX = delta;
                } else { if (JThrowable.pending !== null) break; if (this.formType == jnn(formTypeFactory).VERTICAL_CENTER_FORM) { if (JThrowable.pending !== null) break;
                    deltaY = delta;
                } else { if (JThrowable.pending !== null) break;
                    { JThrowable.raise(new JException().jinit_JException_1(jnn(formTypeFactory).UNK)); break; }
                } } } if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.canvasStrings!.PAINT, e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

