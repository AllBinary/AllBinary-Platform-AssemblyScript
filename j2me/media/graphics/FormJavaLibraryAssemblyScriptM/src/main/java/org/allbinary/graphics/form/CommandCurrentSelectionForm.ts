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
// import javax.microedition.lcdui.Command
// import javax.microedition.lcdui.Graphics
// import org.allbinary.J2MEUtil
// import org.allbinary.animation.Animation
// import org.allbinary.animation.NullAnimationFactory
// import org.allbinary.animation.vector.RectangleAdjustedAnimation
// import org.allbinary.animation.vector.RectangleFilledAdjustedAnimation
// import org.allbinary.graphics.color.BasicColor
// import org.allbinary.graphics.color.BasicColorFactory
// import org.allbinary.graphics.font.UpdateMyFontInterface
// import org.allbinary.graphics.form.item.CommandTextItem
// import org.allbinary.graphics.form.item.ABCustomItem

@global export class CommandCurrentSelectionForm extends ScrollCurrentSelectionForm implements UpdateMyFontInterface {

    jclassName(): string {
        return "org.allbinary.graphics.form.CommandCurrentSelectionForm";
    }
    static readonly BUTTON_GAP: i32 = 3;
    selectedAnimationArray: StaticArray<Animation | null> | null = null;
    unSelectedAnimationArray: StaticArray<Animation | null> | null = null;

    jfields_CommandCurrentSelectionForm(): void {
    this.selectedAnimationArray = new StaticArray<Animation | null>(16);
    this.unSelectedAnimationArray = new StaticArray<Animation | null>(16);
    }
    

    centeredLeft(width: i32): i32 {
        if (JThrowable.pending !== null) return 0;
        return (this.rectangle!.getMaxX() - width) / 2;
    }
    

    getXVerticalForm(index: i32, item: ABCustomItem | null, dx: i32, dy: i32): i32 {
        if (JThrowable.pending !== null) return 0;
        let buttonWidth: i32 = item!.getMinimumWidth() + this.border - CommandCurrentSelectionForm.BUTTON_GAP; if (JThrowable.pending !== null) return 0;
        return this.centeredLeft(buttonWidth) - dx + this.halfBorder + CommandCurrentSelectionForm.BUTTON_GAP;
    }
    

    getSelectedIndexForPointVerticalDx(index: i32, item: ABCustomItem | null, dx: i32, dy: i32): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.centeredLeft(item!.getMinimumWidth() + this.border);
    }
    

    jinit_CommandCurrentSelectionForm_6(title: string | null, items: StaticArray<ABCustomItem | null> | null, border: i32, moveForSmallScreen: bool, backgroundBasicColor: BasicColor | null, foregroundBasicColor: BasicColor | null): CommandCurrentSelectionForm {
        if (JThrowable.pending !== null) return this;
        super.jinit_ScrollCurrentSelectionForm_8(title, items, ItemPaintableFactory.getInstance(), border, -3, moveForSmallScreen, backgroundBasicColor, foregroundBasicColor);
        this.jfields_CommandCurrentSelectionForm(); if (JThrowable.pending !== null) return this;
        this.initAnimations(); if (JThrowable.pending !== null) return this;
        this.addAll(items); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    updateMeasurement(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        this.updateAll(graphics, this.getAllitems()); if (JThrowable.pending !== null) return;
        super.updateMeasurement(graphics); if (JThrowable.pending !== null) return;
    }
    

    initAnimations(): void {
        if (JThrowable.pending !== null) return;
        let nullAnimation: Animation | null = jnp<NullAnimationFactory | null>(NullAnimationFactory.getFactoryInstance()).getInstance1(0); if (JThrowable.pending !== null) return;
        for (let index: i32 = this.selectedAnimationArray!.length; --index >= 0; ) {
            JArrays.put(this.selectedAnimationArray, index, nullAnimation); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        for (let index: i32 = this.unSelectedAnimationArray!.length; --index >= 0; ) {
            JArrays.put(this.unSelectedAnimationArray, index, nullAnimation); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    addAll(items: StaticArray<ABCustomItem | null> | null): void {
        if (JThrowable.pending !== null) return;
        for (let index: i32 = items!.length; --index >= 0; ) {
            this.addAt(index, JArrays.get(items, index)); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    addAt(index: i32, item: ABCustomItem | null): void {
        if (JThrowable.pending !== null) return;
        let basicColorFactory: BasicColorFactory | null = BasicColorFactory.getInstance(); if (JThrowable.pending !== null) return;
        let buttonColor: BasicColor | null = basicColorFactory!.TRANSPARENT_GREY;
        let selectedButtonColor: BasicColor | null = basicColorFactory!.TRANSPARENT_RED;
        let width: i32 = item!.getMinimumWidth(); if (JThrowable.pending !== null) return;
        let height: i32 = item!.getMinimumHeight(); if (JThrowable.pending !== null) return;
        let adjustedBorder: i32 = CommandCurrentSelectionForm.BUTTON_GAP;
        let offset: i32 = -(this.halfBorder + adjustedBorder);
        let rectWidth: i32 = width + this.border - adjustedBorder;
        let rectHeight: i32 = height + this.border - adjustedBorder;
        if (J2MEUtil.isJ2ME() || J2MEUtil.isHTML()) { if (JThrowable.pending !== null) return;
            JArrays.put(this.selectedAnimationArray, index, new RectangleAdjustedAnimation().jinit_RectangleAdjustedAnimation_5(rectWidth, rectHeight, offset, offset, selectedButtonColor)); if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return;
            JArrays.put(this.selectedAnimationArray, index, new RectangleFilledAdjustedAnimation().jinit_RectangleFilledAdjustedAnimation_5(rectWidth, rectHeight, offset, offset, selectedButtonColor)); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        adjustedBorder = 4;
        if (J2MEUtil.isJ2ME() || J2MEUtil.isHTML()) { if (JThrowable.pending !== null) return;
            JArrays.put(this.unSelectedAnimationArray, index, new RectangleAdjustedAnimation().jinit_RectangleAdjustedAnimation_5(rectWidth, rectHeight, offset, offset, buttonColor)); if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return;
            JArrays.put(this.unSelectedAnimationArray, index, new RectangleFilledAdjustedAnimation().jinit_RectangleFilledAdjustedAnimation_5(rectWidth, rectHeight, offset, offset, buttonColor)); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    updateAll(graphics: Graphics | null, items: StaticArray<ABCustomItem | null> | null): void {
        if (JThrowable.pending !== null) return;
        for (let index: i32 = items!.length; --index >= 0; ) {
            jnp(JArrays.get(items, index)).preMeasurement(graphics); if (JThrowable.pending !== null) return;
            this.updateAt(index, JArrays.get(items, index)); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    updateAt(index: i32, item: ABCustomItem | null): void {
        if (JThrowable.pending !== null) return;
        let basicColorFactory: BasicColorFactory | null = BasicColorFactory.getInstance(); if (JThrowable.pending !== null) return;
        let buttonColor: BasicColor | null = basicColorFactory!.TRANSPARENT_GREY;
        let selectedButtonColor: BasicColor | null = basicColorFactory!.TRANSPARENT_RED;
        let width: i32 = item!.getMinimumWidth(); if (JThrowable.pending !== null) return;
        let height: i32 = item!.getMinimumHeight(); if (JThrowable.pending !== null) return;
        let adjustedBorder: i32 = CommandCurrentSelectionForm.BUTTON_GAP;
        let offset: i32 = -(this.halfBorder + adjustedBorder);
        let rectWidth: i32 = width + this.border - adjustedBorder;
        let rectHeight: i32 = height + this.border - adjustedBorder;
        if (J2MEUtil.isJ2ME() || J2MEUtil.isHTML()) { if (JThrowable.pending !== null) return;
            let rectangleAdjustedAnimation: RectangleAdjustedAnimation | null = changetype<RectangleAdjustedAnimation | null>(JArrays.get(this.selectedAnimationArray, index)); if (JThrowable.pending !== null) return;
            rectangleAdjustedAnimation!.setWidth(rectWidth); if (JThrowable.pending !== null) return;
            rectangleAdjustedAnimation!.setHeight(rectHeight); if (JThrowable.pending !== null) return;
            rectangleAdjustedAnimation!.setOffsetX(offset); if (JThrowable.pending !== null) return;
            rectangleAdjustedAnimation!.setOffsetY(offset); if (JThrowable.pending !== null) return;
            rectangleAdjustedAnimation!.setBasicColorP(selectedButtonColor); if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return;
            let rectangleAdjustedAnimation: RectangleFilledAdjustedAnimation | null = changetype<RectangleFilledAdjustedAnimation | null>(JArrays.get(this.selectedAnimationArray, index)); if (JThrowable.pending !== null) return;
            rectangleAdjustedAnimation!.setWidth(rectWidth); if (JThrowable.pending !== null) return;
            rectangleAdjustedAnimation!.setHeight(rectHeight); if (JThrowable.pending !== null) return;
            rectangleAdjustedAnimation!.setOffsetX(offset); if (JThrowable.pending !== null) return;
            rectangleAdjustedAnimation!.setOffsetY(offset); if (JThrowable.pending !== null) return;
            rectangleAdjustedAnimation!.setBasicColorP(selectedButtonColor); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        adjustedBorder = 4;
        if (J2MEUtil.isJ2ME() || J2MEUtil.isHTML()) { if (JThrowable.pending !== null) return;
            let rectangleAdjustedAnimation: RectangleAdjustedAnimation | null = changetype<RectangleAdjustedAnimation | null>(JArrays.get(this.unSelectedAnimationArray, index)); if (JThrowable.pending !== null) return;
            rectangleAdjustedAnimation!.setWidth(rectWidth); if (JThrowable.pending !== null) return;
            rectangleAdjustedAnimation!.setHeight(rectHeight); if (JThrowable.pending !== null) return;
            rectangleAdjustedAnimation!.setOffsetX(offset); if (JThrowable.pending !== null) return;
            rectangleAdjustedAnimation!.setOffsetY(offset); if (JThrowable.pending !== null) return;
            rectangleAdjustedAnimation!.setBasicColorP(buttonColor); if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return;
            let rectangleAdjustedAnimation: RectangleFilledAdjustedAnimation | null = changetype<RectangleFilledAdjustedAnimation | null>(JArrays.get(this.unSelectedAnimationArray, index)); if (JThrowable.pending !== null) return;
            rectangleAdjustedAnimation!.setWidth(rectWidth); if (JThrowable.pending !== null) return;
            rectangleAdjustedAnimation!.setHeight(rectHeight); if (JThrowable.pending !== null) return;
            rectangleAdjustedAnimation!.setOffsetX(offset); if (JThrowable.pending !== null) return;
            rectangleAdjustedAnimation!.setOffsetY(offset); if (JThrowable.pending !== null) return;
            rectangleAdjustedAnimation!.setBasicColorP(buttonColor); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    getSelectedCommand(): Command | null {
        if (JThrowable.pending !== null) return null;
        let index: i32 = super.getSelectedIndex(); if (JThrowable.pending !== null) return null;
        let commandTextItem: CommandTextItem | null = changetype<CommandTextItem | null>(this.get(index)); if (JThrowable.pending !== null) return null;
        return commandTextItem!.getCommand();
    }
    

    append(item: ABCustomItem | null): i32 {
        if (JThrowable.pending !== null) return 0;
        let result: i32 = super.append(item); if (JThrowable.pending !== null) return 0;
        this.addAt(result, item); if (JThrowable.pending !== null) return 0;
        return result;
    }
    

    delete_(itemNum: i32): void {
        if (JThrowable.pending !== null) return;
        super.delete_(itemNum); if (JThrowable.pending !== null) return;
    }
    

    deleteAll(): void {
        if (JThrowable.pending !== null) return;
        this.initAnimations(); if (JThrowable.pending !== null) return;
        super.deleteAll(); if (JThrowable.pending !== null) return;
    }
    

    insert(itemNum: i32, item: ABCustomItem | null): void {
        if (JThrowable.pending !== null) return;
        super.insert(itemNum, item); if (JThrowable.pending !== null) return;
    }
    

    set(itemNum: i32, item: ABCustomItem | null): void {
        if (JThrowable.pending !== null) return;
        super.set(itemNum, item); if (JThrowable.pending !== null) return;
    }
    

    paint(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        this.myFontProcessor!.process(graphics); if (JThrowable.pending !== null) return;
        super.paint(graphics); if (JThrowable.pending !== null) return;
    }
    

    paintItem(graphics: Graphics | null, index: i32, item: ABCustomItem | null, x: i32, y: i32): i32 {
        if (JThrowable.pending !== null) return 0;
        jnp(JArrays.get(this.selectedAnimationArray, index)).paintXY(graphics, x, y); if (JThrowable.pending !== null) return 0;
        return super.paintItem(graphics, index, item, x, y);
    }
    

    paintUnselectedItem(graphics: Graphics | null, index: i32, item: ABCustomItem | null, x: i32, y: i32): i32 {
        if (JThrowable.pending !== null) return 0;
        jnp(JArrays.get(this.unSelectedAnimationArray, index)).paintXY(graphics, x, y); if (JThrowable.pending !== null) return 0;
        return super.paintUnselectedItem(graphics, index, item, x, y);
    }
}

