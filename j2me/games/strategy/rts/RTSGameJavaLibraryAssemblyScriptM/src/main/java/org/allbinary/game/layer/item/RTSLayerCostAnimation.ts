/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2003 AllBinary 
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
// package org.allbinary.game.layer.item
// import javax.microedition.lcdui.Font
// import javax.microedition.lcdui.Graphics
// import javax.microedition.lcdui.Image
// import org.allbinary.game.layer.CostLayerInterfaceFactoryInterface
// import org.allbinary.game.rts.technology.event.TechEventListenerInterface
// import org.allbinary.string.CommonStrings
// import org.allbinary.logic.communication.log.ForcedLogUtil
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.animation.Animation
// import org.allbinary.graphics.font.MyFontProcessor
// import org.allbinary.graphics.font.UpdateMyFontInterface
// import org.allbinary.graphics.font.UpdateMyFontProcessor
// import org.allbinary.logic.NullUtil
// import org.allbinary.logic.util.event.AllBinaryEventObject
// import org.allbinary.logic.math.PrimitiveLongUtil
// import org.allbinary.logic.util.event.EventStrings

@global export class RTSLayerCostAnimation extends Animation implements TechEventListenerInterface, UpdateMyFontInterface {

    jclassName(): string {
        return "org.allbinary.game.layer.item.RTSLayerCostAnimation";
    }
    logUtil: LogUtil | null = null;
    primitiveLongUtil: PrimitiveLongUtil | null = null;
    DOLLAR: string | null = null;
    image: Image | null = null;
    layerInterfaceFactoryInterface: CostLayerInterfaceFactoryInterface | null = null;
    myFontProcessor: MyFontProcessor | null = null;
    costString: StaticArray<u16> | null = null;
    len: i32 = 0;
    adjustedCostX: i32 = 0;
    fontHeight: i32 = 0;

    jfields_RTSLayerCostAnimation(): void {
    this.logUtil = LogUtil.getInstance();
    this.primitiveLongUtil = PrimitiveLongUtil.createPowerOfTen(10000);
    this.DOLLAR = "$";
    
    
    this.myFontProcessor = new UpdateMyFontProcessor().jinit_UpdateMyFontProcessor_1(this);
    this.costString = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_CHAR_ARRAY;
    this.len = 0;
    this.adjustedCostX = 0;
    this.fontHeight = 0;
    }
    

    jinit_RTSLayerCostAnimation_2(image: Image | null, layerInterfaceFactoryInterface: CostLayerInterfaceFactoryInterface | null): RTSLayerCostAnimation {
        if (JThrowable.pending !== null) return this;
        super.jinit_Animation_0();
        this.jfields_RTSLayerCostAnimation();
        this.image = image;
        this.layerInterfaceFactoryInterface = layerInterfaceFactoryInterface;
        this.update(); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    updateMeasurement(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        let font: Font | null = graphics!.getFont(); if (JThrowable.pending !== null) return;
        { const jt = font!.getHeight(); if (JThrowable.pending !== null) return; this.fontHeight = jt; }; if (JThrowable.pending !== null) return;
        { const jt = font!.stringWidth(this.DOLLAR); if (JThrowable.pending !== null) return; this.adjustedCostX = jt; }; if (JThrowable.pending !== null) return;
        { const jt = MyFontProcessor.getInstance(); if (JThrowable.pending !== null) return; this.myFontProcessor = jt; }; if (JThrowable.pending !== null) return;
    }
    

    onEvent(event: AllBinaryEventObject | null): void {
        if (JThrowable.pending !== null) return;
        ForcedLogUtil.log(jnp<EventStrings | null>(EventStrings.getInstance()).PERFORMANCE_MESSAGE, this); if (JThrowable.pending !== null) return;
    }
    

    onTechEvent(event: AllBinaryEventObject | null): void {
        if (JThrowable.pending !== null) return;
        do {
            this.update(); if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return;
            this.logUtil!.put(commonStrings!.EXCEPTION, this, "onTechEvent", e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    update(): void {
        if (JThrowable.pending !== null) return;
        this.len = 0;
        { const jt = this.primitiveLongUtil!.getCharArray(this.layerInterfaceFactoryInterface!.getCost()); if (JThrowable.pending !== null) return; this.costString = jt; }; if (JThrowable.pending !== null) return;
        { const jt = this.primitiveLongUtil!.getCurrentTotalDigits(); if (JThrowable.pending !== null) return; this.len = jt; }; if (JThrowable.pending !== null) return;
    }
    

    paintXY(graphics: Graphics | null, x: i32, y: i32): void {
        if (JThrowable.pending !== null) return;
        this.myFontProcessor!.process(graphics); if (JThrowable.pending !== null) return;
        super.paintXY(graphics, x, y); if (JThrowable.pending !== null) return;
        let adjustedCostY: i32 = this.image!.getHeight() - this.fontHeight; if (JThrowable.pending !== null) return;
        let xa: i32 = x + 2;
        graphics!.drawString(this.DOLLAR, xa, y + adjustedCostY, 0); if (JThrowable.pending !== null) return;
        graphics!.drawChars(this.costString, 0, this.len, x + this.adjustedCostX, y + adjustedCostY, 0); if (JThrowable.pending !== null) return;
    }
}

