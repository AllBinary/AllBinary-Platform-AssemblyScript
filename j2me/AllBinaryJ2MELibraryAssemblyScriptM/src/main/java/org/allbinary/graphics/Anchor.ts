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
// package org.allbinary.graphics
// import javax.microedition.lcdui.Graphics

@global export class Anchor extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.Anchor";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (Anchor.jclinitDone) return;
        const jsaved = JThrowable.take(); Anchor.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        Anchor.jclinitDone = true;
        Anchor.jclinit_TOP_LEFT(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_TOP_LEFT: i32 = 0;
    static get TOP_LEFT(): i32 {
        Anchor.jclinit();
        return Anchor.jv_TOP_LEFT;
    }
    static set TOP_LEFT(value: i32) {
        Anchor.jclinit();
        Anchor.jv_TOP_LEFT = value;
    }
    static jclinit_TOP_LEFT(): void {
        Anchor.jv_TOP_LEFT = Graphics.TOP & Graphics.LEFT;
    }

    jinit_Anchor_0(): Anchor {
        super.jinit_JObject_0();
        return this;
    }
}

