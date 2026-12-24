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
// import org.allbinary.math.Angle
// import org.allbinary.math.AngleFactory
// import org.allbinary.string.CommonStrings
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListS
// import org.allbinary.vector.VectorInfo

@global export class VectorRotationGenerator extends JObject {

    jclassName(): string {
        return "org.allbinary.animation.VectorRotationGenerator";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (VectorRotationGenerator.jclinitDone) return;
        const jsaved = JThrowable.take(); VectorRotationGenerator.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        VectorRotationGenerator.jclinitDone = true;
        VectorRotationGenerator.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: VectorRotationGenerator | null = null;
    static get instance(): VectorRotationGenerator | null {
        VectorRotationGenerator.jclinit();
        return VectorRotationGenerator.jv_instance;
    }
    static set instance(value: VectorRotationGenerator | null) {
        VectorRotationGenerator.jclinit();
        VectorRotationGenerator.jv_instance = value;
    }
    static jclinit_instance(): void {
        VectorRotationGenerator.jv_instance = new VectorRotationGenerator().jinit_VectorRotationGenerator_0();
    }
    logUtil: LogUtil | null = null;
    vectorAnimationUtil: VectorAnimationUtil | null = null;
    angleFactory: AngleFactory | null = null;

    jfields_VectorRotationGenerator(): void {
    this.logUtil = LogUtil.getInstance();
    this.vectorAnimationUtil = VectorAnimationUtil.getInstance();
    this.angleFactory = AngleFactory.getInstance();
    }
    

    static getInstance(): VectorRotationGenerator | null {
        return VectorRotationGenerator.instance;
    }
    

    jinit_VectorRotationGenerator_0(): VectorRotationGenerator {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_VectorRotationGenerator();
        return this;
    }
    

    getInstance1(vectorRotationInfo: VectorInfo | null): StaticArray<StaticArray<StaticArray<i32> | null> | null> | null {
        if (JThrowable.pending !== null) return null;
        return this.getInstanceFrames(vectorRotationInfo!.getWidth(), vectorRotationInfo!.getHeight(), vectorRotationInfo!.getPoints(), vectorRotationInfo!.getTotalFrames());
    }
    

    getInstanceFrames(width: i32, height: i32, points: StaticArray<StaticArray<i32> | null> | null, frames: i32): StaticArray<StaticArray<StaticArray<i32> | null> | null> | null {
        if (JThrowable.pending !== null) return null;
        do {
            let totalAngle: i16 = jnn(this.angleFactory).TOTAL_ANGLE; if (JThrowable.pending !== null) break;
            let angleIncrement: i32 = jidiv(<i32>((<i32>(totalAngle))), <i32>(frames)); if (JThrowable.pending !== null) break;
            let pointsBasicArrayList: BasicArrayList | null = new BasicArrayListS().jinit_BasicArrayListS_1(jidiv(<i32>((<i32>(totalAngle))), <i32>(angleIncrement))); if (JThrowable.pending !== null) break;
            let pointBasicArrayList: BasicArrayList | null = new BasicArrayListS().jinit_BasicArrayListS_1(JArrays.len(points)); if (JThrowable.pending !== null) break;
            let pointFactory: PointFactory | null = PointFactory.getInstance(); if (JThrowable.pending !== null) break;
            let size: i32 = JArrays.len(points); if (JThrowable.pending !== null) break;
            for (let index: i32 = 0; index < size; index++) {
                { const jarg1 = jnn(pointFactory).createXY(JArrays.getn(JArrays.getn(points, index), 0), JArrays.getn(JArrays.getn(points, index), 1)); if (JThrowable.pending !== null) break; jnn(pointBasicArrayList).add(jarg1); } if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            let index: i32 = 0;
            while (index < (<i32>(totalAngle))) {
                { const jarg1 = this.getListAtAngle(width, height, pointBasicArrayList, jnn(this.angleFactory).getAt(index)); if (JThrowable.pending !== null) break; jnn(pointsBasicArrayList).add(jarg1); } if (JThrowable.pending !== null) break;
                index += angleIncrement;
            } if (JThrowable.pending !== null) break;
            let newPoints: StaticArray<StaticArray<StaticArray<i32> | null> | null> | null = jnn(this.vectorAnimationUtil).toAnimationArrayFromListOfPointListWithPointsPerFrame(pointsBasicArrayList, jnn(pointBasicArrayList).size()); if (JThrowable.pending !== null) break;
            return newPoints;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return null;
            this.logUtil!.put(commonStrings!.EXCEPTION, this, commonStrings!.GET_INSTANCE, e); if (JThrowable.pending !== null) return null;
            return jnp<NullUtil | null>(NullUtil.getInstance()).NULL_INT_ARRAY_ARRAY_ARRAY;
        } if (JThrowable.pending !== null) return null;
        return null;
    }
    

    getListAtAngle(width: i32, height: i32, pointBasicArrayList: BasicArrayList | null, angle: Angle | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        let graphicsPipe: BasicGraphicsPipeline | null = new BasicGraphicsPipeline().jinit_BasicGraphicsPipeline_1(pointBasicArrayList); if (JThrowable.pending !== null) return null;
        graphicsPipe!.createMatrix(); if (JThrowable.pending !== null) return null;
        graphicsPipe!.translate(-(width >> 1), -(height >> 1)); if (JThrowable.pending !== null) return null;
        graphicsPipe!.rotateToAngle(angle); if (JThrowable.pending !== null) return null;
        graphicsPipe!.translate((width >> 1), (height >> 1)); if (JThrowable.pending !== null) return null;
        return graphicsPipe!.getMatrix();
    }
}

