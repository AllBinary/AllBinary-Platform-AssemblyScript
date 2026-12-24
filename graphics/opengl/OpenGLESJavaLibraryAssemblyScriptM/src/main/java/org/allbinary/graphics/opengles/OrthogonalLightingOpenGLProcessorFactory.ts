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
// package org.allbinary.graphics.opengles

@global export class OrthogonalLightingOpenGLProcessorFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.opengles.OrthogonalLightingOpenGLProcessorFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (OrthogonalLightingOpenGLProcessorFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); OrthogonalLightingOpenGLProcessorFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        OrthogonalLightingOpenGLProcessorFactory.jclinitDone = true;
        OrthogonalLightingOpenGLProcessorFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: OrthogonalLightingOpenGLProcessorFactory | null = null;
    static get instance(): OrthogonalLightingOpenGLProcessorFactory | null {
        OrthogonalLightingOpenGLProcessorFactory.jclinit();
        return OrthogonalLightingOpenGLProcessorFactory.jv_instance;
    }
    static set instance(value: OrthogonalLightingOpenGLProcessorFactory | null) {
        OrthogonalLightingOpenGLProcessorFactory.jclinit();
        OrthogonalLightingOpenGLProcessorFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        OrthogonalLightingOpenGLProcessorFactory.jv_instance = new OrthogonalLightingOpenGLProcessorFactory().jinit_OrthogonalLightingOpenGLProcessorFactory_0();
    }
    sceneLightingOrthogonalModeOpenGLProcessor: OpenGLProcessor | null = null;
    sceneLightsOrthogonalModeOpenGLProcessor: OpenGLProcessor | null = null;

    jfields_OrthogonalLightingOpenGLProcessorFactory(): void {
    this.sceneLightingOrthogonalModeOpenGLProcessor = NullOpenGLProcessorFactory.getInstance();
    this.sceneLightsOrthogonalModeOpenGLProcessor = NullOpenGLProcessorFactory.getInstance();
    }

    jinit_OrthogonalLightingOpenGLProcessorFactory_0(): OrthogonalLightingOpenGLProcessorFactory {
        super.jinit_JObject_0();
        this.jfields_OrthogonalLightingOpenGLProcessorFactory();
        return this;
    }
    

    static getInstance(): OrthogonalLightingOpenGLProcessorFactory | null {
        return OrthogonalLightingOpenGLProcessorFactory.instance;
    }
}

