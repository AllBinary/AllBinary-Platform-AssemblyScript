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
// import org.allbinary.animation.Animation
// import org.allbinary.graphics.font.MyFontProcessor
// import org.allbinary.graphics.font.UpdateMyFontInterface
// import org.allbinary.graphics.font.UpdateMyFontProcessor

@global export class RTSLayerTextAnimation extends Animation implements UpdateMyFontInterface {

    jclassName(): string {
        return "org.allbinary.game.layer.item.RTSLayerTextAnimation";
    }
    image: Image | null = null;
    text: string | null = null;
    myFontProcessor: MyFontProcessor | null = null;
    fontHeight: i32 = 0;

    jfields_RTSLayerTextAnimation(): void {
    
    
    this.myFontProcessor = new UpdateMyFontProcessor().jinit_UpdateMyFontProcessor_1(this);
    this.fontHeight = 0;
    }
    

    jinit_RTSLayerTextAnimation_2(text: string | null, image: Image | null): RTSLayerTextAnimation {
        if (JThrowable.pending !== null) return this;
        super.jinit_Animation_0();
        this.jfields_RTSLayerTextAnimation();
        this.text = text;
        this.image = image;
        return this;
    }
    

    updateMeasurement(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        let font: Font | null = graphics!.getFont(); if (JThrowable.pending !== null) return;
        { const jt = font!.getHeight(); if (JThrowable.pending !== null) return; this.fontHeight = jt; }; if (JThrowable.pending !== null) return;
        { const jt = MyFontProcessor.getInstance(); if (JThrowable.pending !== null) return; this.myFontProcessor = jt; }; if (JThrowable.pending !== null) return;
    }
    

    paintXY(graphics: Graphics | null, x: i32, y: i32): void {
        if (JThrowable.pending !== null) return;
        this.myFontProcessor!.process(graphics); if (JThrowable.pending !== null) return;
        super.paintXY(graphics, x, y); if (JThrowable.pending !== null) return;
        let adjustedCostY: i32 = this.image!.getHeight() - this.fontHeight; if (JThrowable.pending !== null) return;
        graphics!.drawString(this.text, x, y + adjustedCostY, 0); if (JThrowable.pending !== null) return;
    }
}

