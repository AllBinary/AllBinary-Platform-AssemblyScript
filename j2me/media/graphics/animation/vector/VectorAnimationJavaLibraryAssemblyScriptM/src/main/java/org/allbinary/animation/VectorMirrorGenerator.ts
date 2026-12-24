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
// import org.allbinary.graphics.PointFactory
// import org.allbinary.graphics.pipeline.BasicGraphicsPipeline
// import org.allbinary.logic.NullUtil
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.string.CommonStrings
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListS

@global export class VectorMirrorGenerator extends JObject {

    jclassName(): string {
        return "org.allbinary.animation.VectorMirrorGenerator";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (VectorMirrorGenerator.jclinitDone) return;
        const jsaved = JThrowable.take(); VectorMirrorGenerator.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        VectorMirrorGenerator.jclinitDone = true;
        VectorMirrorGenerator.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: VectorMirrorGenerator | null = null;
    static get instance(): VectorMirrorGenerator | null {
        VectorMirrorGenerator.jclinit();
        return VectorMirrorGenerator.jv_instance;
    }
    static set instance(value: VectorMirrorGenerator | null) {
        VectorMirrorGenerator.jclinit();
        VectorMirrorGenerator.jv_instance = value;
    }
    static jclinit_instance(): void {
        VectorMirrorGenerator.jv_instance = new VectorMirrorGenerator().jinit_VectorMirrorGenerator_0();
    }
    logUtil: LogUtil | null = null;
    vectorAnimationUtil: VectorAnimationUtil | null = null;

    jfields_VectorMirrorGenerator(): void {
    this.logUtil = LogUtil.getInstance();
    this.vectorAnimationUtil = VectorAnimationUtil.getInstance();
    }
    

    static getInstance(): VectorMirrorGenerator | null {
        return VectorMirrorGenerator.instance;
    }
    

    jinit_VectorMirrorGenerator_0(): VectorMirrorGenerator {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_VectorMirrorGenerator();
        return this;
    }
    

    getInstance_2_intAAAint(points: StaticArray<StaticArray<StaticArray<i32> | null> | null> | null, width: i32): StaticArray<StaticArray<StaticArray<i32> | null> | null> | null {
        if (JThrowable.pending !== null) return null;
        do {
            let pointFactory: PointFactory | null = PointFactory.getInstance(); if (JThrowable.pending !== null) break;
            let pointBasicArrayList: BasicArrayList | null = null;
            let nextPoints: StaticArray<StaticArray<i32> | null> | null = null;
            let size2: i32 = 0;
            let size: i32 = JArrays.len(points); if (JThrowable.pending !== null) break;
            let pointsBasicArrayList: BasicArrayList | null = new BasicArrayListS().jinit_BasicArrayListS_1(size); if (JThrowable.pending !== null) break;
            for (let frame: i32 = 0; frame < size; frame++) {
                { const jt = JArrays.getn(points, frame); if (JThrowable.pending !== null) break; nextPoints = jt; }; if (JThrowable.pending !== null) break;
                { const jt = JArrays.len(nextPoints); if (JThrowable.pending !== null) break; size2 = jt; }; if (JThrowable.pending !== null) break;
                { const jt = new BasicArrayListS().jinit_BasicArrayListS_1(size2); if (JThrowable.pending !== null) break; pointBasicArrayList = jt; }; if (JThrowable.pending !== null) break;
                for (let index: i32 = 0; index < size2; index++) {
                    { const jarg1 = jnn(pointFactory).createXY(JArrays.getn(JArrays.getn(nextPoints, index), 0), JArrays.getn(JArrays.getn(nextPoints, index), 1)); if (JThrowable.pending !== null) break; jnn(pointBasicArrayList).add(jarg1); } if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
                jnn(pointsBasicArrayList).add(pointBasicArrayList); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            for (let index: i32 = 0; (index < JArrays.len(points)) && JThrowable.pending === null; index++) {
                { const jarg1 = this.getInstance_2_BasicArrayListint(changetype<BasicArrayList | null>(JArrays.getn(jnn(pointsBasicArrayList).objectArray, index)), width); if (JThrowable.pending !== null) break; jnn(pointsBasicArrayList).add(jarg1); } if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            let newPoints: StaticArray<StaticArray<StaticArray<i32> | null> | null> | null = jnn(this.vectorAnimationUtil).toAnimationArrayFromListOfPointList(pointsBasicArrayList); if (JThrowable.pending !== null) break;
            return newPoints;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return null;
            this.logUtil!.put(commonStrings!.EXCEPTION, this, commonStrings!.GET_INSTANCE, e); if (JThrowable.pending !== null) return null;
            return jnp<NullUtil | null>(NullUtil.getInstance()).NULL_INT_ARRAY_ARRAY_ARRAY;
        } if (JThrowable.pending !== null) return null;
        return null;
    }
    

    getInstance_2_BasicArrayListint(pointBasicArrayList: BasicArrayList | null, width: i32): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        let graphicsPipe: BasicGraphicsPipeline | null = new BasicGraphicsPipeline().jinit_BasicGraphicsPipeline_1(pointBasicArrayList); if (JThrowable.pending !== null) return null;
        graphicsPipe!.createMatrix(); if (JThrowable.pending !== null) return null;
        graphicsPipe!.mirror(width); if (JThrowable.pending !== null) return null;
        return graphicsPipe!.getMatrix();
    }
}

