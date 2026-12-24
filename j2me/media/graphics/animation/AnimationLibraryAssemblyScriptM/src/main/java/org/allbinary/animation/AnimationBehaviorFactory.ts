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

@global export class AnimationBehaviorFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.animation.AnimationBehaviorFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (AnimationBehaviorFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); AnimationBehaviorFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        AnimationBehaviorFactory.jclinitDone = true;
        AnimationBehaviorFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: AnimationBehaviorFactory | null = null;
    static get instance(): AnimationBehaviorFactory | null {
        AnimationBehaviorFactory.jclinit();
        return AnimationBehaviorFactory.jv_instance;
    }
    static set instance(value: AnimationBehaviorFactory | null) {
        AnimationBehaviorFactory.jclinit();
        AnimationBehaviorFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        AnimationBehaviorFactory.jv_instance = new AnimationBehaviorFactory().jinit_AnimationBehaviorFactory_0();
    }

    jinit_AnimationBehaviorFactory_0(): AnimationBehaviorFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): AnimationBehaviorFactory | null {
        return AnimationBehaviorFactory.instance;
    }
    

    getOrCreateInstance(): AnimationBehavior | null {
        if (JThrowable.pending !== null) return null;
        return AnimationBehavior.getInstance();
    }
}

