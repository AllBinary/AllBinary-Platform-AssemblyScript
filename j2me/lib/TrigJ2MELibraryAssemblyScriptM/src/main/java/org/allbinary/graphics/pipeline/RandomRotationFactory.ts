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
// package org.allbinary.graphics.pipeline
// import org.allbinary.game.rand.MyRandomFactory
// import org.allbinary.math.AngleFactory
// import org.allbinary.util.BasicArrayList

@global export class RandomRotationFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.pipeline.RandomRotationFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (RandomRotationFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); RandomRotationFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        RandomRotationFactory.jclinitDone = true;
        RandomRotationFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: RandomRotationFactory | null = null;
    static get instance(): RandomRotationFactory | null {
        RandomRotationFactory.jclinit();
        return RandomRotationFactory.jv_instance;
    }
    static set instance(value: RandomRotationFactory | null) {
        RandomRotationFactory.jclinit();
        RandomRotationFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        RandomRotationFactory.jv_instance = new RandomRotationFactory().jinit_RandomRotationFactory_0();
    }
    myRandomFactory: MyRandomFactory | null = null;
    angleFactory: AngleFactory | null = null;

    jfields_RandomRotationFactory(): void {
    this.myRandomFactory = MyRandomFactory.getInstance();
    this.angleFactory = AngleFactory.getInstance();
    }

    jinit_RandomRotationFactory_0(): RandomRotationFactory {
        super.jinit_JObject_0();
        this.jfields_RandomRotationFactory();
        return this;
    }
    

    static getInstance(): RandomRotationFactory | null {
        return RandomRotationFactory.instance;
    }
    

    getInstanceList(vector: BasicArrayList | null, howMuch: i32): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        let graphicsPipe: BasicGraphicsPipeline | null = new BasicGraphicsPipeline().jinit_BasicGraphicsPipeline_1(vector); if (JThrowable.pending !== null) return null;
        graphicsPipe!.createMatrix(); if (JThrowable.pending !== null) return null;
        graphicsPipe!.rotateToAngle(this.angleFactory!.getAt(this.getNextRandomAngle(howMuch))); if (JThrowable.pending !== null) return null;
        return graphicsPipe!.getMatrix();
    }
    

    getNextRandomAngle(howMuch: i32): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.myRandomFactory!.getNextInt(howMuch * 10);
    }
}

