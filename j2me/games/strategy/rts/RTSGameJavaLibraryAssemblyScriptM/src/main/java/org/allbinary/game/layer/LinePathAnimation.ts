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

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (LinePathAnimation.jclinitDone) return;
        const jsaved = JThrowable.take(); LinePathAnimation.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        LinePathAnimation.jclinitDone = true;
        LinePathAnimation.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: LinePathAnimation | null = null;
    static get instance(): LinePathAnimation | null {
        LinePathAnimation.jclinit();
        return LinePathAnimation.jv_instance;
    }
    static set instance(value: LinePathAnimation | null) {
        LinePathAnimation.jclinit();
        LinePathAnimation.jv_instance = value;
    }
    static jclinit_instance(): void {
        LinePathAnimation.jv_instance = new LinePathAnimation().jinit_LinePathAnimation_0();
    }

    jinit_LinePathAnimation_0(): LinePathAnimation {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): LinePathAnimation | null {
        return LinePathAnimation.instance;
    }
    

    paint(graphics: Graphics | null, point: GPoint | null, nextPoint: GPoint | null, tiledLayer: Layer | null): void {
        if (JThrowable.pending !== null) return;
        graphics!.drawLine(nextPoint!.getX(), nextPoint!.getY(), point!.getX(), point!.getY()); if (JThrowable.pending !== null) return;
    }
}

