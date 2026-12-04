/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2022 AllBinary 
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
// import javax.microedition.lcdui.Graphics
// import org.allbinary.graphics.GPoint
// import org.allbinary.layer.Layer

@global export class LinePathAnimation extends JObject {

    jclassName(): string {
        return "org.allbinary.game.layer.LinePathAnimation";
    }
    @lazy static jv_instance: LinePathAnimation | null = null;
    @lazy static js_instance: bool = false;
    static get instance(): LinePathAnimation | null {
        if (!LinePathAnimation.js_instance) {
            LinePathAnimation.js_instance = true;
            LinePathAnimation.jv_instance = new LinePathAnimation().jinit_LinePathAnimation_0();
        }
        return LinePathAnimation.jv_instance;
    }
    static set instance(value: LinePathAnimation | null) {
        LinePathAnimation.js_instance = true;
        LinePathAnimation.jv_instance = value;
    }

    jinit_LinePathAnimation_0(): LinePathAnimation {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): LinePathAnimation | null {
        return LinePathAnimation.instance;
    }
    

    paint(graphics: Graphics | null, point: GPoint | null, nextPoint: GPoint | null, tiledLayer: Layer | null): void {
        graphics!.drawLine(nextPoint!.getX(), nextPoint!.getY(), point!.getX(), point!.getY()); if (JThrowable.pending !== null) return;
    }
}

