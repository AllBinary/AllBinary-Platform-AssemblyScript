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
    @lazy static jv_instance: ShapeTypeFactory | null = null;
    @lazy static js_instance: bool = false;
    static get instance(): ShapeTypeFactory | null {
        if (!ShapeTypeFactory.js_instance) {
            ShapeTypeFactory.js_instance = true;
            ShapeTypeFactory.jv_instance = new ShapeTypeFactory().jinit_ShapeTypeFactory_0();
        }
        return ShapeTypeFactory.jv_instance;
    }
    static set instance(value: ShapeTypeFactory | null) {
        ShapeTypeFactory.js_instance = true;
        ShapeTypeFactory.jv_instance = value;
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
        super.jinit_JObject_0();
        this.jfields_ShapeTypeFactory();
        this.LINE = new ShapeType().jinit_ShapeType_1(this.KEY_LINE); if (JThrowable.pending !== null) return this;
        this.CIRCLE = new ShapeType().jinit_ShapeType_1(this.KEY_CIRCLE); if (JThrowable.pending !== null) return this;
        this.RECTANGLE = new ShapeType().jinit_ShapeType_1(this.KEY_RECTANGLE); if (JThrowable.pending !== null) return this;
        return this;
    }
}

