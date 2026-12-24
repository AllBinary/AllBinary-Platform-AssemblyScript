/*
 *
 * AllBinary Open License Version 1
 * Copyright (c) 2011 AllBinary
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
// import org.allbinary.media.ScaleProperties

@global export class NullIndexedAnimationFactory extends JObject implements AnimationInterfaceFactoryInterface, ProceduralAnimationInterfaceFactoryInterface {

    jclassName(): string {
        return "org.allbinary.animation.NullIndexedAnimationFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullIndexedAnimationFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); NullIndexedAnimationFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullIndexedAnimationFactory.jclinitDone = true;
        NullIndexedAnimationFactory.jclinit_NULL_INDEXED_ANIMATION_ARRAY(); if (JThrowable.pending !== null) return;
        NullIndexedAnimationFactory.jclinit_NULL_INDEXED_ANIMATION_FACTORY(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_INDEXED_ANIMATION_ARRAY: StaticArray<IndexedAnimation | null> | null = null;
    static get NULL_INDEXED_ANIMATION_ARRAY(): StaticArray<IndexedAnimation | null> | null {
        NullIndexedAnimationFactory.jclinit();
        return NullIndexedAnimationFactory.jv_NULL_INDEXED_ANIMATION_ARRAY;
    }
    static set NULL_INDEXED_ANIMATION_ARRAY(value: StaticArray<IndexedAnimation | null> | null) {
        NullIndexedAnimationFactory.jclinit();
        NullIndexedAnimationFactory.jv_NULL_INDEXED_ANIMATION_ARRAY = value;
    }
    static jclinit_NULL_INDEXED_ANIMATION_ARRAY(): void {
        NullIndexedAnimationFactory.jv_NULL_INDEXED_ANIMATION_ARRAY = new StaticArray<IndexedAnimation | null>(0);
    }
    @lazy static jv_NULL_INDEXED_ANIMATION_FACTORY: NullIndexedAnimationFactory | null = null;
    static get NULL_INDEXED_ANIMATION_FACTORY(): NullIndexedAnimationFactory | null {
        NullIndexedAnimationFactory.jclinit();
        return NullIndexedAnimationFactory.jv_NULL_INDEXED_ANIMATION_FACTORY;
    }
    static set NULL_INDEXED_ANIMATION_FACTORY(value: NullIndexedAnimationFactory | null) {
        NullIndexedAnimationFactory.jclinit();
        NullIndexedAnimationFactory.jv_NULL_INDEXED_ANIMATION_FACTORY = value;
    }
    static jclinit_NULL_INDEXED_ANIMATION_FACTORY(): void {
        NullIndexedAnimationFactory.jv_NULL_INDEXED_ANIMATION_FACTORY = new NullIndexedAnimationFactory().jinit_NullIndexedAnimationFactory_0();
    }
    NULL_ANIMATION: Animation | null = null;

    jfields_NullIndexedAnimationFactory(): void {
    this.NULL_ANIMATION = new NullIndexedAnimationInner().jinit_NullIndexedAnimationInner_0();
    }
    

    jinit_NullIndexedAnimationFactory_0(): NullIndexedAnimationFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_NullIndexedAnimationFactory();
        return this;
    }
    

    static getFactoryInstance(): NullIndexedAnimationFactory | null {
        return NullIndexedAnimationFactory.NULL_INDEXED_ANIMATION_FACTORY;
    }
    

    getInstance1(instanceId: i32): Animation | null {
        return this.NULL_ANIMATION;
    }
    

    getInstanceAnimation(animationInterface: Animation | null): Animation | null {
        return this.NULL_ANIMATION;
    }
    

    setInitialScale(scaleProperties: ScaleProperties | null): void {
    }
}

