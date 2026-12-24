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
// package org.allbinary.graphics

@global export class GraphicsStrings extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.GraphicsStrings";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GraphicsStrings.jclinitDone) return;
        const jsaved = JThrowable.take(); GraphicsStrings.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GraphicsStrings.jclinitDone = true;
        GraphicsStrings.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: GraphicsStrings | null = null;
    static get instance(): GraphicsStrings | null {
        GraphicsStrings.jclinit();
        return GraphicsStrings.jv_instance;
    }
    static set instance(value: GraphicsStrings | null) {
        GraphicsStrings.jclinit();
        GraphicsStrings.jv_instance = value;
    }
    static jclinit_instance(): void {
        GraphicsStrings.jv_instance = new GraphicsStrings().jinit_GraphicsStrings_0();
    }
    ANIMATION: string | null = null;
    ANGLE: string | null = null;
    MOVEMENT_ANGLE: string | null = null;
    ROTATION: string | null = null;
    OPACITY: string | null = null;
    HTML: string | null = null;
    WIDTH: string | null = null;
    HEIGHT: string | null = null;

    jfields_GraphicsStrings(): void {
    this.ANIMATION = "animation";
    this.ANGLE = "angle";
    this.MOVEMENT_ANGLE = "movement_angle";
    this.ROTATION = "rotation";
    this.OPACITY = "opacity";
    this.HTML = "HTML";
    this.WIDTH = "width";
    this.HEIGHT = "height";
    }

    jinit_GraphicsStrings_0(): GraphicsStrings {
        super.jinit_JObject_0();
        this.jfields_GraphicsStrings();
        return this;
    }
    

    static getInstance(): GraphicsStrings | null {
        return GraphicsStrings.instance;
    }
}

