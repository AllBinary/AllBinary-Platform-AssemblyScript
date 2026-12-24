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
// import org.allbinary.graphics.GPoint
// import org.allbinary.graphics.PointFactory
// import org.allbinary.graphics.pipeline.RandomRotationFactory
// import org.allbinary.graphics.pipeline.RandomTranslation
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD
// import org.allbinary.util.BasicArrayListS

@global export class VectorExplosionGenerator extends JObject {

    jclassName(): string {
        return "org.allbinary.animation.VectorExplosionGenerator";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (VectorExplosionGenerator.jclinitDone) return;
        const jsaved = JThrowable.take(); VectorExplosionGenerator.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        VectorExplosionGenerator.jclinitDone = true;
        VectorExplosionGenerator.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: VectorExplosionGenerator | null = null;
    static get instance(): VectorExplosionGenerator | null {
        VectorExplosionGenerator.jclinit();
        return VectorExplosionGenerator.jv_instance;
    }
    static set instance(value: VectorExplosionGenerator | null) {
        VectorExplosionGenerator.jclinit();
        VectorExplosionGenerator.jv_instance = value;
    }
    static jclinit_instance(): void {
        VectorExplosionGenerator.jv_instance = new VectorExplosionGenerator().jinit_VectorExplosionGenerator_0();
    }
    RANDOM: VectorExplosionType | null = null;
    ROTATION: VectorExplosionType | null = null;
    vectorAnimationUtil: VectorAnimationUtil | null = null;
    randomRotationFactory: RandomRotationFactory | null = null;

    jfields_VectorExplosionGenerator(): void {
    this.RANDOM = new VectorExplosionType().jinit_VectorExplosionType_0();
    this.ROTATION = new VectorExplosionType().jinit_VectorExplosionType_0();
    this.vectorAnimationUtil = VectorAnimationUtil.getInstance();
    this.randomRotationFactory = RandomRotationFactory.getInstance();
    }
    

    static getInstance(): VectorExplosionGenerator | null {
        return VectorExplosionGenerator.instance;
    }
    

    jinit_VectorExplosionGenerator_0(): VectorExplosionGenerator {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_VectorExplosionGenerator();
        return this;
    }
    

    createList(list: BasicArrayList | null, howMuch: i32, type: VectorExplosionType | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        let point: GPoint | null = null;
        let size: i32 = list!.size(); if (JThrowable.pending !== null) return null;
        let points: StaticArray<StaticArray<i32> | null> | null = JArrays.new2<i32>(size, 2);
        for (let index: i32 = 0; index < size; index++) {
            point = changetype<GPoint | null>(JArrays.get(list!.objectArray, index)); if (JThrowable.pending !== null) return null;
            JArrays.put(JArrays.get(points, index), 0, point!.getX()); if (JThrowable.pending !== null) return null;
            JArrays.put(JArrays.get(points, index), 1, point!.getY()); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return this.createListFromPoints(list, points, howMuch, type);
    }
    

    getInstance3(points: StaticArray<StaticArray<i32> | null> | null, howMuch: i32, type: VectorExplosionType | null): StaticArray<StaticArray<StaticArray<i32> | null> | null> | null {
        if (JThrowable.pending !== null) return null;
        let pointsBasicArrayList: BasicArrayList | null = this.getInstanceStartFrame(points, howMuch, type, true); if (JThrowable.pending !== null) return null;
        let tempBasicArrayList: BasicArrayList | null = changetype<BasicArrayList | null>(JArrays.get(pointsBasicArrayList!.objectArray, 0)); if (JThrowable.pending !== null) return null;
        let newPoints: StaticArray<StaticArray<StaticArray<i32> | null> | null> | null = this.vectorAnimationUtil!.toAnimationArrayFromListOfPointListWithPointsPerFrame(pointsBasicArrayList, tempBasicArrayList!.size()); if (JThrowable.pending !== null) return null;
        return newPoints;
    }
    

    getInstanceStartFrame(points: StaticArray<StaticArray<i32> | null> | null, howMuch: i32, type: VectorExplosionType | null, startFrame: bool): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        do {
            let pointsBasicArrayList: BasicArrayList | null = new BasicArrayListS().jinit_BasicArrayListS_1(howMuch); if (JThrowable.pending !== null) break;
            { const jarg1 = this.createPointsBasicArrayList(points); if (JThrowable.pending !== null) break; jnn(pointsBasicArrayList).add(jarg1); } if (JThrowable.pending !== null) break;
            let frameIndex: i32 = 0;
            let tempBasicArrayList: BasicArrayList | null = null;
            let pointBasicArrayList: BasicArrayList | null = null;
            while (frameIndex < howMuch) {
                { const jt = changetype<BasicArrayList | null>(JArrays.getn(jnn(pointsBasicArrayList).objectArray, frameIndex)); if (JThrowable.pending !== null) break; tempBasicArrayList = jt; }; if (JThrowable.pending !== null) break;
                { const jt = this.createListFromPoints(tempBasicArrayList, points, howMuch, type); if (JThrowable.pending !== null) break; pointBasicArrayList = jt; }; if (JThrowable.pending !== null) break;
                jnn(pointsBasicArrayList).add(pointBasicArrayList); if (JThrowable.pending !== null) break;
                frameIndex++;
            } if (JThrowable.pending !== null) break;
            if (!startFrame) {
                jnn(pointsBasicArrayList).removeAt(0); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            return pointsBasicArrayList;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            { JThrowable.raise(e); return null; }
        } if (JThrowable.pending !== null) return null;
        return null;
    }
    

    createListFromPoints(tempBasicArrayList: BasicArrayList | null, points: StaticArray<StaticArray<i32> | null> | null, howMuch: i32, type: VectorExplosionType | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        let index: i32 = 0;
        let pointBasicArrayList: BasicArrayList | null = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) return null;
        let sectionBasicArrayList: BasicArrayList | null = null;
        while (index < points!.length) {
            { const jt = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) return null; sectionBasicArrayList = jt; }; if (JThrowable.pending !== null) return null;
            while ((JArrays.get(JArrays.get(points, index), 0) != 1000) && JThrowable.pending === null) {
                sectionBasicArrayList!.add(JArrays.get(tempBasicArrayList!.objectArray, index)); if (JThrowable.pending !== null) return null;
                index++;
                if (index >= points!.length) {
                    break;
                }
            } if (JThrowable.pending !== null) return null;
            { const jt = RandomTranslation.getInstance2(sectionBasicArrayList, howMuch); if (JThrowable.pending !== null) return null; sectionBasicArrayList = jt; }; if (JThrowable.pending !== null) return null;
            if (type == this.ROTATION) {
                { const jt = this.randomRotationFactory!.getInstanceList(sectionBasicArrayList, howMuch); if (JThrowable.pending !== null) return null; sectionBasicArrayList = jt; }; if (JThrowable.pending !== null) return null;
            } if (JThrowable.pending !== null) return null;
            let size: i32 = sectionBasicArrayList!.size(); if (JThrowable.pending !== null) return null;
            for (let index2: i32 = 0; index2 < size; index2++) {
                pointBasicArrayList!.add(JArrays.get(sectionBasicArrayList!.objectArray, index2)); if (JThrowable.pending !== null) return null;
            } if (JThrowable.pending !== null) return null;
            if (index >= points!.length) {
                break;
            } else if (JArrays.get(JArrays.get(points, index), 0) == 1000) { if (JThrowable.pending !== null) return null;
                pointBasicArrayList!.add(JArrays.get(tempBasicArrayList!.objectArray, index)); if (JThrowable.pending !== null) return null;
                index++;
            } if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return pointBasicArrayList;
    }
    

    createPointsBasicArrayList(points: StaticArray<StaticArray<i32> | null> | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        if (points!.length == 0) {
            { JThrowable.raise(new JException().jinit_JException_1("Not Points Provided")); return null; }
        } if (JThrowable.pending !== null) return null;
        let firstPointBasicArrayList: BasicArrayList | null = new BasicArrayListS().jinit_BasicArrayListS_1(points!.length); if (JThrowable.pending !== null) return null;
        let pointFactory: PointFactory | null = PointFactory.getInstance(); if (JThrowable.pending !== null) return null;
        for (let index: i32 = 0; index < points!.length; index++) {
            firstPointBasicArrayList!.add(pointFactory!.createXY(JArrays.get(JArrays.get(points, index), 0), JArrays.get(JArrays.get(points, index), 1))); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return firstPointBasicArrayList;
    }
}

