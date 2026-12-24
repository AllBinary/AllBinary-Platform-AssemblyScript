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

@global export class LinePathRelativeAnimation extends LinePathAnimation {

    jclassName(): string {
        return "org.allbinary.game.layer.LinePathRelativeAnimation";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (LinePathRelativeAnimation.jclinitDone) return;
        const jsaved = JThrowable.take(); LinePathRelativeAnimation.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        LinePathRelativeAnimation.jclinitDone = true;
        LinePathRelativeAnimation.jclinit_instanceC(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instanceC: LinePathRelativeAnimation | null = null;
    static get instanceC(): LinePathRelativeAnimation | null {
        LinePathRelativeAnimation.jclinit();
        return LinePathRelativeAnimation.jv_instanceC;
    }
    static set instanceC(value: LinePathRelativeAnimation | null) {
        LinePathRelativeAnimation.jclinit();
        LinePathRelativeAnimation.jv_instanceC = value;
    }
    static jclinit_instanceC(): void {
        LinePathRelativeAnimation.jv_instanceC = new LinePathRelativeAnimation().jinit_LinePathRelativeAnimation_0();
    }

    jinit_LinePathRelativeAnimation_0(): LinePathRelativeAnimation {
        super.jinit_LinePathAnimation_0();
        return this;
    }
    

    static getInstance(): LinePathAnimation | null {
        return LinePathRelativeAnimation.instanceC;
    }
    

    paint(graphics: Graphics | null, point: GPoint | null, nextPoint: GPoint | null, tiledLayer: Layer | null): void {
        if (JThrowable.pending !== null) return;
        graphics!.drawLine(nextPoint!.getX() - tiledLayer!.getXP(), nextPoint!.getY() - tiledLayer!.getYP(), point!.getX() - tiledLayer!.getXP(), point!.getY() - tiledLayer!.getYP()); if (JThrowable.pending !== null) return;
    }
}

