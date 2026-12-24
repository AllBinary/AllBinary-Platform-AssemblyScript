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
// package org.allbinary.graphics.displayable.screen
// import org.allbinary.graphics.paint.NullPaintable
// import org.allbinary.graphics.paint.Paintable

@global export class FullScreenPaintableFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.displayable.screen.FullScreenPaintableFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (FullScreenPaintableFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); FullScreenPaintableFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        FullScreenPaintableFactory.jclinitDone = true;
        FullScreenPaintableFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: FullScreenPaintableFactory | null = null;
    static get instance(): FullScreenPaintableFactory | null {
        FullScreenPaintableFactory.jclinit();
        return FullScreenPaintableFactory.jv_instance;
    }
    static set instance(value: FullScreenPaintableFactory | null) {
        FullScreenPaintableFactory.jclinit();
        FullScreenPaintableFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        FullScreenPaintableFactory.jv_instance = new FullScreenPaintableFactory().jinit_FullScreenPaintableFactory_0();
    }
    paintable: Paintable | null = null;

    jfields_FullScreenPaintableFactory(): void {
    this.paintable = NullPaintable.getInstance();
    }

    jinit_FullScreenPaintableFactory_0(): FullScreenPaintableFactory {
        super.jinit_JObject_0();
        this.jfields_FullScreenPaintableFactory();
        return this;
    }
    

    static getInstance(): FullScreenPaintableFactory | null {
        return FullScreenPaintableFactory.instance;
    }
}

