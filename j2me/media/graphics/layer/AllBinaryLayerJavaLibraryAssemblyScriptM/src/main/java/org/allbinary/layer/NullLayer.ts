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
// package org.allbinary.layer
// import javax.microedition.lcdui.Graphics

@global export class NullLayer extends Layer {

    jclassName(): string {
        return "org.allbinary.layer.NullLayer";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullLayer.jclinitDone) return;
        const jsaved = JThrowable.take(); NullLayer.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullLayer.jclinitDone = true;
        NullLayer.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: NullLayer | null = null;
    static get instance(): NullLayer | null {
        NullLayer.jclinit();
        return NullLayer.jv_instance;
    }
    static set instance(value: NullLayer | null) {
        NullLayer.jclinit();
        NullLayer.jv_instance = value;
    }
    static jclinit_instance(): void {
        NullLayer.jv_instance = new NullLayer().jinit_NullLayer_0();
    }
    

    static getInstance(): NullLayer | null {
        return NullLayer.instance;
    }
    

    jinit_NullLayer_0(): NullLayer {
        if (JThrowable.pending !== null) return this;
        super.jinit_Layer_2(0, 0);
        return this;
    }
    

    paint(graphics: Graphics | null): void {
    }
}

