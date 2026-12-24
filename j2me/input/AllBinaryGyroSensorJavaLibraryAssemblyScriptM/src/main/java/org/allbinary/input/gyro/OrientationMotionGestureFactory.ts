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
// package org.allbinary.input.gyro
// import org.allbinary.game.input.InputFactory
// import org.allbinary.input.motion.gesture.MotionGestureInput
// import org.allbinary.logic.NullUtil

@global export class OrientationMotionGestureFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.input.gyro.OrientationMotionGestureFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (OrientationMotionGestureFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); OrientationMotionGestureFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        OrientationMotionGestureFactory.jclinitDone = true;
        OrientationMotionGestureFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: Object | null = null;
    static get instance(): Object | null {
        OrientationMotionGestureFactory.jclinit();
        return OrientationMotionGestureFactory.jv_instance;
    }
    static set instance(value: Object | null) {
        OrientationMotionGestureFactory.jclinit();
        OrientationMotionGestureFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        OrientationMotionGestureFactory.jv_instance = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT;
    }
    LEFT: MotionGestureInput | null = null;
    RIGHT: MotionGestureInput | null = null;
    UP: MotionGestureInput | null = null;
    DOWN: MotionGestureInput | null = null;
    ROLL_LEFT: MotionGestureInput | null = null;
    ROLL_RIGHT: MotionGestureInput | null = null;

    jfields_OrientationMotionGestureFactory(): void {
    
    
    
    
    
    
    }
    

    static getInstance(): OrientationMotionGestureFactory | null {
        if (JThrowable.pending !== null) return null;
        if (OrientationMotionGestureFactory.instance == changetype<Object | null>(jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT)) { if (JThrowable.pending !== null) return null;
            { const jt = new OrientationMotionGestureFactory().jinit_OrientationMotionGestureFactory_0(); if (JThrowable.pending !== null) return null; OrientationMotionGestureFactory.instance = jt; }; if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return changetype<OrientationMotionGestureFactory | null>(OrientationMotionGestureFactory.instance);
    }
    

    jinit_OrientationMotionGestureFactory_0(): OrientationMotionGestureFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_OrientationMotionGestureFactory();
        let MAX: i32 = jnp<InputFactory | null>(InputFactory.getInstance()).MAX; if (JThrowable.pending !== null) return this;
        { const jt = new MotionGestureInput().jinit_MotionGestureInput_2(MAX - 20, "Left Orient"); if (JThrowable.pending !== null) return this; this.LEFT = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = new MotionGestureInput().jinit_MotionGestureInput_2(MAX - 21, "Right Orient"); if (JThrowable.pending !== null) return this; this.RIGHT = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = new MotionGestureInput().jinit_MotionGestureInput_2(MAX - 22, "Up Orient"); if (JThrowable.pending !== null) return this; this.UP = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = new MotionGestureInput().jinit_MotionGestureInput_2(MAX - 23, "Down Orient"); if (JThrowable.pending !== null) return this; this.DOWN = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = new MotionGestureInput().jinit_MotionGestureInput_2(MAX - 24, "Roll Left"); if (JThrowable.pending !== null) return this; this.ROLL_LEFT = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = new MotionGestureInput().jinit_MotionGestureInput_2(MAX - 25, "Roll Right"); if (JThrowable.pending !== null) return this; this.ROLL_RIGHT = jt; }; if (JThrowable.pending !== null) return this;
        return this;
    }
}

