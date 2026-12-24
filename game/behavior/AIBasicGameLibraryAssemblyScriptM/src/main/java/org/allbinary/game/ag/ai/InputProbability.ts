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
// package org.allbinary.game.ag.ai
// import org.allbinary.logic.StdUtil
// import org.allbinary.logic.math.SmallIntegerSingletonFactory
// import org.allbinary.time.TimeDelayHelper
// import org.allbinary.util.ABHashtable

@global export class InputProbability extends JObject {

    jclassName(): string {
        return "org.allbinary.game.ag.ai.InputProbability";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (InputProbability.jclinitDone) return;
        const jsaved = JThrowable.take(); InputProbability.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        InputProbability.jclinitDone = true;
        InputProbability.jclinit_INPUT_PROBABILITY(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_INPUT_PROBABILITY: JInteger | null = null;
    static get INPUT_PROBABILITY(): JInteger | null {
        InputProbability.jclinit();
        return InputProbability.jv_INPUT_PROBABILITY;
    }
    static set INPUT_PROBABILITY(value: JInteger | null) {
        InputProbability.jclinit();
        InputProbability.jv_INPUT_PROBABILITY = value;
    }
    static jclinit_INPUT_PROBABILITY(): void {
        InputProbability.jv_INPUT_PROBABILITY = jnp<SmallIntegerSingletonFactory | null>(SmallIntegerSingletonFactory.getInstance()).getAt(0);
    }
    likelyhoodIntegerArray: StaticArray<StaticArray<JInteger | null> | null> | null = null;
    repeatLikelyhoodIntegerArray: StaticArray<JInteger | null> | null = null;
    max: i32 = 0;
    timeDelayHelper: TimeDelayHelper | null = null;

    jfields_InputProbability(): void {
    
    
    
    
    }
    

    jinit_InputProbability_4(likelyhoodIntegerArray: StaticArray<StaticArray<JInteger | null> | null> | null, repeatLikelyhoodIntegerArray: StaticArray<JInteger | null> | null, max_: i32, timeDelayHelper: TimeDelayHelper | null): InputProbability {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_InputProbability();
        this.likelyhoodIntegerArray = likelyhoodIntegerArray;
        this.repeatLikelyhoodIntegerArray = repeatLikelyhoodIntegerArray;
        this.max = max_;
        this.timeDelayHelper = timeDelayHelper;
        return this;
    }
    

    getLikelyhoodIntegerArray(): StaticArray<StaticArray<JInteger | null> | null> | null {
        return this.likelyhoodIntegerArray;
    }
    

    getRepeatLikelyhoodIntegerArray(): StaticArray<JInteger | null> | null {
        return this.repeatLikelyhoodIntegerArray;
    }
    

    getMax(): i32 {
        return this.max;
    }
    

    getTimeDelayHelper(): TimeDelayHelper | null {
        return this.timeDelayHelper;
    }
    

    toHashtable(): ABHashtable | null {
        if (JThrowable.pending !== null) return null;
        let hashtable: ABHashtable | null = jnp<StdUtil | null>(StdUtil.getInstance()).createHashtable(); if (JThrowable.pending !== null) return null;
        hashtable!.put(InputProbability.INPUT_PROBABILITY, this); if (JThrowable.pending !== null) return null;
        return hashtable;
    }
}

