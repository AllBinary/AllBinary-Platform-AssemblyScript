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

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullShaderComposite.jclinitDone) return;
        const jsaved = JThrowable.take(); NullShaderComposite.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullShaderComposite.jclinitDone = true;
        NullShaderComposite.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: NullShaderComposite | null = null;
    static get instance(): NullShaderComposite | null {
        NullShaderComposite.jclinit();
        return NullShaderComposite.jv_instance;
    }
    static set instance(value: NullShaderComposite | null) {
        NullShaderComposite.jclinit();
        NullShaderComposite.jv_instance = value;
    }
    static jclinit_instance(): void {
        NullShaderComposite.jv_instance = new NullShaderComposite_Anon_instance_1().jinit_NullShaderComposite_Anon_instance_1_8(jnp<OpenGLCapabilities | null>(OpenGLCapabilities.getInstance()).VERSION_2_0, StaticArray.fromArray<Shader | null>([new Shader().jinit_Shader_0(), new Shader().jinit_Shader_0()]), CompositeShaderUpdater.getInstance(), ShaderInitializer.getInstance(), ModelViewProjection.getInstance(), NullOpenGLProcessorFactory.getInstance(), NullOpenGLProcessorFactory.getInstance(), NullOpenGLProcessorFactory.getInstance());
    }
    

    static getInstance(): ShaderComposite | null {
        return NullShaderComposite.instance;
    }
    

    jinit_NullShaderComposite_8(requiresOpenGLVersion: string | null, shaderArray: StaticArray<Shader | null> | null, compositeShaderUpdater: CompositeShaderUpdater | null, shaderInitializer: ShaderInitializer | null, modelViewProjection: ModelViewProjection | null, colorOpenGLProcessor: OpenGLProcessor | null, vertexOpenGLProcessor: OpenGLProcessor | null, disableProgramShaderOpenGLProcessor: OpenGLProcessor | null): NullShaderComposite {
        if (JThrowable.pending !== null) return this;
        super.jinit_ShaderComposite_8(requiresOpenGLVersion, shaderArray, compositeShaderUpdater, shaderInitializer, modelViewProjection, colorOpenGLProcessor, vertexOpenGLProcessor, disableProgramShaderOpenGLProcessor);
        { const jt = NullOpenGLProcessorFactory.getInstance(); if (JThrowable.pending !== null) return this; this.useProgramShaderOpenGLProcessor = jt; }; if (JThrowable.pending !== null) return this;
        return this;
    }
}

@global export class NullShaderComposite_Anon_instance_1 extends NullShaderComposite {

    jclassName(): string {
        return "org.allbinary.graphics.opengles.shader.NullShaderComposite_Anon_instance_1";
    }
        

        jinit_NullShaderComposite_Anon_instance_1_8(jarg0: string | null, jarg1: StaticArray<Shader | null> | null, jarg2: CompositeShaderUpdater | null, jarg3: ShaderInitializer | null, jarg4: ModelViewProjection | null, jarg5: OpenGLProcessor | null, jarg6: OpenGLProcessor | null, jarg7: OpenGLProcessor | null): NullShaderComposite_Anon_instance_1 {
            if (JThrowable.pending !== null) return this;
            super.jinit_NullShaderComposite_8(jarg0, jarg1, jarg2, jarg3, jarg4, jarg5, jarg6, jarg7);
            return this;
        }
        

        init(gl: GL10 | null): void {
        }
}

