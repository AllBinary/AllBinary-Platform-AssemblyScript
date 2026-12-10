/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2025 AllBinary 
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
// package org.allbinary.graphics.opengles.shader
// import org.allbinary.logic.NullUtil

@global export class ModelViewProjection extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.opengles.shader.ModelViewProjection";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ModelViewProjection.jclinitDone) return;
        ModelViewProjection.jclinitDone = true;
        ModelViewProjection.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ModelViewProjection | null = null;
    static get instance(): ModelViewProjection | null {
        ModelViewProjection.jclinit();
        return ModelViewProjection.jv_instance;
    }
    static set instance(value: ModelViewProjection | null) {
        ModelViewProjection.jclinit();
        ModelViewProjection.jv_instance = value;
    }
    static jclinit_instance(): void {
        ModelViewProjection.jv_instance = new ModelViewProjection().jinit_ModelViewProjection_0();
    }

    jinit_ModelViewProjection_0(): ModelViewProjection {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): ModelViewProjection | null {
        return ModelViewProjection.instance;
    }
    

    get(): StaticArray<f32> | null {
        return NullUtil.getInstance()!.NULL_FLOAT_ARRAY;
    }
}

