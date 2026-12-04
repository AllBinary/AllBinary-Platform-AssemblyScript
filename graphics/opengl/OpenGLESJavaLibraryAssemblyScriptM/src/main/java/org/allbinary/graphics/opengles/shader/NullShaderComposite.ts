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
// import javax.microedition.khronos.opengles.GL10
// import org.allbinary.graphics.opengles.NullOpenGLProcessorFactory
// import org.allbinary.graphics.opengles.OpenGLCapabilities
// import org.allbinary.graphics.opengles.OpenGLProcessor

@global export class NullShaderComposite extends ShaderComposite {

    jclassName(): string {
        return "org.allbinary.graphics.opengles.shader.NullShaderComposite";
    }
    @lazy static jv_instance: NullShaderComposite | null = null;
    @lazy static js_instance: bool = false;
    static get instance(): NullShaderComposite | null {
        if (!NullShaderComposite.js_instance) {
            NullShaderComposite.js_instance = true;
            NullShaderComposite.jv_instance = changetype<NullShaderComposite | null>(0) /* Java anonymous class: not converted
        

        init(gl: GL10 | null): void {
        } */;
        }
        return NullShaderComposite.jv_instance;
    }
    static set instance(value: NullShaderComposite | null) {
        NullShaderComposite.js_instance = true;
        NullShaderComposite.jv_instance = value;
    }
    

    static getInstance(): ShaderComposite | null {
        return NullShaderComposite.instance;
    }
    

    jinit_NullShaderComposite_8(requiresOpenGLVersion: string | null, shaderArray: StaticArray<Shader | null> | null, compositeShaderUpdater: CompositeShaderUpdater | null, shaderInitializer: ShaderInitializer | null, modelViewProjection: ModelViewProjection | null, colorOpenGLProcessor: OpenGLProcessor | null, vertexOpenGLProcessor: OpenGLProcessor | null, disableProgramShaderOpenGLProcessor: OpenGLProcessor | null): NullShaderComposite {
        super.jinit_ShaderComposite_8(requiresOpenGLVersion, shaderArray, compositeShaderUpdater, shaderInitializer, modelViewProjection, colorOpenGLProcessor, vertexOpenGLProcessor, disableProgramShaderOpenGLProcessor);
        this.useProgramShaderOpenGLProcessor = NullOpenGLProcessorFactory.getInstance(); if (JThrowable.pending !== null) return this;
        return this;
    }
}

