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
// package org.allbinary.image
// import javax.microedition.khronos.opengles.GL
// import javax.microedition.lcdui.ChoiceGroupImageFactory
// import javax.microedition.lcdui.Graphics
// import javax.microedition.lcdui.Image
// import org.allbinary.graphics.opengles.OpenGLFeatureFactory
// import org.allbinary.game.configuration.feature.Features

@global export class ChoiceGroupImageUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.image.ChoiceGroupImageUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ChoiceGroupImageUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); ChoiceGroupImageUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ChoiceGroupImageUtil.jclinitDone = true;
        ChoiceGroupImageUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ChoiceGroupImageUtil | null = null;
    static get instance(): ChoiceGroupImageUtil | null {
        ChoiceGroupImageUtil.jclinit();
        return ChoiceGroupImageUtil.jv_instance;
    }
    static set instance(value: ChoiceGroupImageUtil | null) {
        ChoiceGroupImageUtil.jclinit();
        ChoiceGroupImageUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        ChoiceGroupImageUtil.jv_instance = new ChoiceGroupImageUtil().jinit_ChoiceGroupImageUtil_0();
    }

    jinit_ChoiceGroupImageUtil_0(): ChoiceGroupImageUtil {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): ChoiceGroupImageUtil | null {
        return ChoiceGroupImageUtil.instance;
    }
    

    init(): void {
        if (JThrowable.pending !== null) return;
        let features: Features | null = Features.getInstance(); if (JThrowable.pending !== null) return;
        let choiceGroupFactory: ChoiceGroupImageFactory | null = ChoiceGroupImageFactory.getInstance(); if (JThrowable.pending !== null) return;
        let imageArray: StaticArray<Image | null> | null = choiceGroupFactory!.getImageArray(); if (JThrowable.pending !== null) return;
        if (features!.isDefault(jnp<OpenGLFeatureFactory | null>(OpenGLFeatureFactory.getInstance()).OPENGL)) { if (JThrowable.pending !== null) return;
            let preResourceImageUtil: PreResourceImageUtil | null = PreResourceImageUtil.getInstance(); if (JThrowable.pending !== null) return;
            let size: i32 = imageArray!.length;
            for (let index: i32 = 0; index < size; index++) {
                JArrays.put(imageArray, index, preResourceImageUtil!.encapsulate(JArrays.get(imageArray, index))); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            choiceGroupFactory!.init(imageArray); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    update_1_GL(gl: GL | null): void {
        if (JThrowable.pending !== null) return;
        let features: Features | null = Features.getInstance(); if (JThrowable.pending !== null) return;
        let choiceGroupFactory: ChoiceGroupImageFactory | null = ChoiceGroupImageFactory.getInstance(); if (JThrowable.pending !== null) return;
        let imageArray: StaticArray<Image | null> | null = choiceGroupFactory!.getImageArray(); if (JThrowable.pending !== null) return;
        if (features!.isDefault(jnp<OpenGLFeatureFactory | null>(OpenGLFeatureFactory.getInstance()).OPENGL)) { if (JThrowable.pending !== null) return;
            let preResourceImageUtil: PreResourceImageUtil | null = PreResourceImageUtil.getInstance(); if (JThrowable.pending !== null) return;
            let size: i32 = imageArray!.length;
            for (let index: i32 = 0; index < size; index++) {
                preResourceImageUtil!.updateGL(gl, JArrays.get(imageArray, index)); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        choiceGroupFactory!.init(imageArray); if (JThrowable.pending !== null) return;
    }
    

    update_1_Graphics(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        let features: Features | null = Features.getInstance(); if (JThrowable.pending !== null) return;
        let choiceGroupFactory: ChoiceGroupImageFactory | null = ChoiceGroupImageFactory.getInstance(); if (JThrowable.pending !== null) return;
        let imageArray: StaticArray<Image | null> | null = choiceGroupFactory!.getImageArray(); if (JThrowable.pending !== null) return;
        if (features!.isDefault(jnp<OpenGLFeatureFactory | null>(OpenGLFeatureFactory.getInstance()).OPENGL)) { if (JThrowable.pending !== null) return;
            let preResourceImageUtil: PreResourceImageUtil | null = PreResourceImageUtil.getInstance(); if (JThrowable.pending !== null) return;
            let size: i32 = imageArray!.length;
            for (let index: i32 = 0; index < size; index++) {
                preResourceImageUtil!.update(graphics, JArrays.get(imageArray, index)); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        choiceGroupFactory!.init(imageArray); if (JThrowable.pending !== null) return;
    }
}

