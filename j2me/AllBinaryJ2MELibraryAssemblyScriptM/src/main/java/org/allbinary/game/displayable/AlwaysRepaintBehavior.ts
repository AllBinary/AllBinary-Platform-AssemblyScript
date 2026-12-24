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
// package org.allbinary.game.displayable
// import javax.microedition.lcdui.Canvas
// import org.allbinary.game.configuration.feature.Features
// import org.allbinary.graphics.displayable.DisplayInfoSingleton
// import org.allbinary.graphics.opengles.OpenGLFeatureFactory
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.string.CommonStrings
// import org.allbinary.thread.NullRunnable

@global export class AlwaysRepaintBehavior extends RepaintBehavior {

    jclassName(): string {
        return "org.allbinary.game.displayable.AlwaysRepaintBehavior";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (AlwaysRepaintBehavior.jclinitDone) return;
        const jsaved = JThrowable.take(); AlwaysRepaintBehavior.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        AlwaysRepaintBehavior.jclinitDone = true;
        AlwaysRepaintBehavior.jclinit_instanceC(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instanceC: AlwaysRepaintBehavior | null = null;
    static get instanceC(): AlwaysRepaintBehavior | null {
        AlwaysRepaintBehavior.jclinit();
        return AlwaysRepaintBehavior.jv_instanceC;
    }
    static set instanceC(value: AlwaysRepaintBehavior | null) {
        AlwaysRepaintBehavior.jclinit();
        AlwaysRepaintBehavior.jv_instanceC = value;
    }
    static jclinit_instanceC(): void {
        AlwaysRepaintBehavior.jv_instanceC = new AlwaysRepaintBehavior().jinit_AlwaysRepaintBehavior_0();
    }
    NAME_AlwaysRepaintBehavior: string | null = null;

    jfields_AlwaysRepaintBehavior(): void {
    this.NAME_AlwaysRepaintBehavior = "AlwaysRepaintBehavior";
    }

    jinit_AlwaysRepaintBehavior_0(): AlwaysRepaintBehavior {
        super.jinit_RepaintBehavior_0();
        this.jfields_AlwaysRepaintBehavior();
        return this;
    }
    

    static getInstance(): AlwaysRepaintBehavior | null {
        return AlwaysRepaintBehavior.instanceC;
    }
    

    repaint(canvas: Canvas | null): void {
        if (JThrowable.pending !== null) return;
        let features: Features | null = Features.getInstance(); if (JThrowable.pending !== null) return;
        let openGLFeatureFactory: OpenGLFeatureFactory | null = OpenGLFeatureFactory.getInstance(); if (JThrowable.pending !== null) return;
        if (features!.isFeature(openGLFeatureFactory!.OPENGL)) { if (JThrowable.pending !== null) return;
            jnp<DisplayInfoSingleton | null>(DisplayInfoSingleton.getInstance()).process(); if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return;
            let thread: JThread | null = new JThread().jinit_JThread_2(new RepaintRunnable().jinit_RepaintRunnable_1(canvas), this.NAME_AlwaysRepaintBehavior); if (JThrowable.pending !== null) return;
            thread!.start(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    onChangeRepaint(canvas: Canvas | null): void {
    }
}

