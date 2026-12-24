/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2026 AllBinary 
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
// package org.allbinary.animation

@global export class ShapeTypeFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.animation.ShapeTypeFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ShapeTypeFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); ShapeTypeFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ShapeTypeFactory.jclinitDone = true;
        ShapeTypeFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ShapeTypeFactory | null = null;
    static get instance(): ShapeTypeFactory | null {
        ShapeTypeFactory.jclinit();
        return ShapeTypeFactory.jv_instance;
    }
    static set instance(value: ShapeTypeFactory | null) {
        ShapeTypeFactory.jclinit();
        ShapeTypeFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        ShapeTypeFactory.jv_instance = new ShapeTypeFactory().jinit_ShapeTypeFactory_0();
    }
    KEY_LINE: string | null = null;
    KEY_CIRCLE: string | null = null;
    KEY_RECTANGLE: string | null = null;
    KEY_RECT: string | null = null;
    LINE: ShapeType | null = null;
    CIRCLE: ShapeType | null = null;
    RECTANGLE: ShapeType | null = null;

    jfields_ShapeTypeFactory(): void {
    this.KEY_LINE = "line";
    this.KEY_CIRCLE = "circle";
    this.KEY_RECTANGLE = "rectangle";
    this.KEY_RECT = "rect";
    
    
    
    }
    

    static getInstance(): ShapeTypeFactory | null {
        return ShapeTypeFactory.instance;
    }
    

    jinit_ShapeTypeFactory_0(): ShapeTypeFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_ShapeTypeFactory();
        { const jt = new ShapeType().jinit_ShapeType_1(this.KEY_LINE); if (JThrowable.pending !== null) return this; this.LINE = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = new ShapeType().jinit_ShapeType_1(this.KEY_CIRCLE); if (JThrowable.pending !== null) return this; this.CIRCLE = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = new ShapeType().jinit_ShapeType_1(this.KEY_RECTANGLE); if (JThrowable.pending !== null) return this; this.RECTANGLE = jt; }; if (JThrowable.pending !== null) return this;
        return this;
    }
}

