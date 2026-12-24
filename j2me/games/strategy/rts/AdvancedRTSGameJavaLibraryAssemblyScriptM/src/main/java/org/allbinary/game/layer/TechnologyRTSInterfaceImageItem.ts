/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2006 AllBinary 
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
// package org.allbinary.game.layer
// import javax.microedition.lcdui.Font
// import javax.microedition.lcdui.Graphics
// import javax.microedition.lcdui.Image
// import javax.microedition.lcdui.NullImage
// import org.allbinary.graphics.form.item.ABCustomImageItem
// import org.allbinary.logic.java.character.CharArrayFactory
// import org.allbinary.graphics.color.BasicColor
// import org.allbinary.graphics.font.MyFontProcessor
// import org.allbinary.graphics.font.UpdateMyFontInterface
// import org.allbinary.graphics.font.UpdateMyFontProcessor
// import org.allbinary.logic.math.PrimitiveLongUtil

@global export class TechnologyRTSInterfaceImageItem extends ABCustomImageItem implements UpdateMyFontInterface {

    jclassName(): string {
        return "org.allbinary.game.layer.TechnologyRTSInterfaceImageItem";
    }
    rtsInterface: RTSInterface | null = null;
    primitiveLongUtil: PrimitiveLongUtil | null = null;
    LEVEL: string | null = null;
    COST: string | null = null;
    DOLLAR: string | null = null;
    myFontProcessor_TechnologyRTSInterfaceImageItem: MyFontProcessor | null = null;
    costString: StaticArray<u16> | null = null;
    costLength: i32 = 0;
    levelString: StaticArray<u16> | null = null;
    levelLength: i32 = 0;
    adjustedCostLabelY: i32 = 0;
    adjustedCostX: i32 = 0;
    adjustedCostY: i32 = 0;
    adjustedLevelX: i32 = 0;
    adjustedLevelY: i32 = 0;

    jfields_TechnologyRTSInterfaceImageItem(): void {
    
    this.primitiveLongUtil = PrimitiveLongUtil.createPowerOfTen(10000);
    this.LEVEL = "Level";
    this.COST = "Cost";
    this.DOLLAR = "$";
    this.myFontProcessor_TechnologyRTSInterfaceImageItem = new UpdateMyFontProcessor().jinit_UpdateMyFontProcessor_1(this);
    this.costString = jnp<CharArrayFactory | null>(CharArrayFactory.getInstance()).getZeroCharArray();
    this.costLength = 0;
    this.levelString = jnp<CharArrayFactory | null>(CharArrayFactory.getInstance()).getZeroCharArray();
    this.levelLength = 0;
    this.adjustedCostLabelY = 0;
    this.adjustedCostX = 0;
    this.adjustedCostY = 0;
    this.adjustedLevelX = 0;
    this.adjustedLevelY = 0;
    }
    

    jinit_TechnologyRTSInterfaceImageItem_6(label: string | null, img: Image | null, layout: i32, altText: string | null, basicColor: BasicColor | null, rtsInterface: RTSInterface | null): TechnologyRTSInterfaceImageItem {
        if (JThrowable.pending !== null) return this;
        super.jinit_ABCustomImageItem_6(label, img, layout, altText, basicColor, 0);
        this.jfields_TechnologyRTSInterfaceImageItem();
        this.rtsInterface = rtsInterface;
        this.update(); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    updateMeasurement(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        let font: Font | null = graphics!.getFont(); if (JThrowable.pending !== null) return;
        let fontHeight: i32 = font!.getHeight(); if (JThrowable.pending !== null) return;
        let imageHeight: i32 = 0;
        let image: Image | null = this.getImage(); if (JThrowable.pending !== null) return;
        if (image != NullImage.NULL_IMAGE) {
            { const jt = image!.getHeight(); if (JThrowable.pending !== null) return; imageHeight = jt; }; if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.adjustedCostLabelY = -this.yOffset + imageHeight - (3 * fontHeight);
        this.adjustedCostY = -this.yOffset + imageHeight - (2 * fontHeight);
        { const jt = 2 + (JString.length0(this.DOLLAR) * (fontHeight - 1)); if (JThrowable.pending !== null) return; this.adjustedCostX = jt; }; if (JThrowable.pending !== null) return;
        this.adjustedLevelY = -this.yOffset + imageHeight - fontHeight;
        { const jt = 2 + (JString.length0(this.LEVEL) * (fontHeight - 1)); if (JThrowable.pending !== null) return; this.adjustedLevelX = jt; }; if (JThrowable.pending !== null) return;
        { const jt = MyFontProcessor.getInstance(); if (JThrowable.pending !== null) return; this.myFontProcessor_TechnologyRTSInterfaceImageItem = jt; }; if (JThrowable.pending !== null) return;
    }
    

    getRtsInterface(): RTSInterface | null {
        return this.rtsInterface;
    }
    

    update(): void {
        if (JThrowable.pending !== null) return;
        { const jt = this.primitiveLongUtil!.getCharArray(jnp(this.getRtsInterface()).getUpgradeCost()); if (JThrowable.pending !== null) return; this.costString = jt; }; if (JThrowable.pending !== null) return;
        { const jt = this.primitiveLongUtil!.getCharArray(jnp(this.getRtsInterface()).getLevel()); if (JThrowable.pending !== null) return; this.levelString = jt; }; if (JThrowable.pending !== null) return;
    }
    

    paintXY(graphics: Graphics | null, x: i32, y: i32): void {
        if (JThrowable.pending !== null) return;
        this.myFontProcessor_TechnologyRTSInterfaceImageItem!.process(graphics); if (JThrowable.pending !== null) return;
        super.paintXY(graphics, x, y); if (JThrowable.pending !== null) return;
        let xa: i32 = x + 2;
        graphics!.drawString(this.COST, xa, y + this.adjustedCostLabelY, 0); if (JThrowable.pending !== null) return;
        graphics!.drawString(this.DOLLAR, xa, y + this.adjustedCostY, 0); if (JThrowable.pending !== null) return;
        graphics!.drawChars(this.costString, 0, this.costLength, x + this.adjustedCostX, y + this.adjustedCostY, 0); if (JThrowable.pending !== null) return;
        graphics!.drawString(this.LEVEL, xa, y + this.adjustedLevelY, 0); if (JThrowable.pending !== null) return;
        graphics!.drawChars(this.levelString, 0, this.levelLength, x + this.adjustedLevelX, y + this.adjustedLevelY, 0); if (JThrowable.pending !== null) return;
    }
}

