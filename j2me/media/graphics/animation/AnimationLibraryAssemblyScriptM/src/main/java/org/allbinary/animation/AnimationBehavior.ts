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
// package org.allbinary.animation

@global export class AnimationBehavior extends JObject {

    jclassName(): string {
        return "org.allbinary.animation.AnimationBehavior";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (AnimationBehavior.jclinitDone) return;
        const jsaved = JThrowable.take(); AnimationBehavior.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        AnimationBehavior.jclinitDone = true;
        AnimationBehavior.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: AnimationBehavior | null = null;
    static get instance(): AnimationBehavior | null {
        AnimationBehavior.jclinit();
        return AnimationBehavior.jv_instance;
    }
    static set instance(value: AnimationBehavior | null) {
        AnimationBehavior.jclinit();
        AnimationBehavior.jv_instance = value;
    }
    static jclinit_instance(): void {
        AnimationBehavior.jv_instance = new AnimationBehavior().jinit_AnimationBehavior_0();
    }

    jinit_AnimationBehavior_0(): AnimationBehavior {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): AnimationBehavior | null {
        return AnimationBehavior.instance;
    }
    

    reset(): void {
    }
}

