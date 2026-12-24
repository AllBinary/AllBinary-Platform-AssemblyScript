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
// package org.allbinary.game.layer.pickup
// import javax.microedition.lcdui.Graphics
// import org.allbinary.animation.Animation
// import org.allbinary.animation.NullAnimationFactory
// import org.allbinary.graphics.PointFactory
// import org.allbinary.graphics.Rectangle
// import org.allbinary.layer.AllBinaryLayer
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.view.ViewPosition

@global export class IconLayer extends AllBinaryLayer {

    jclassName(): string {
        return "org.allbinary.game.layer.pickup.IconLayer";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (IconLayer.jclinitDone) return;
        const jsaved = JThrowable.take(); IconLayer.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        IconLayer.jclinitDone = true;
        IconLayer.jclinit_NULL_ICON_LAYER(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_ICON_LAYER: IconLayer | null = null;
    static get NULL_ICON_LAYER(): IconLayer | null {
        IconLayer.jclinit();
        return IconLayer.jv_NULL_ICON_LAYER;
    }
    static set NULL_ICON_LAYER(value: IconLayer | null) {
        IconLayer.jclinit();
        IconLayer.jv_NULL_ICON_LAYER = value;
    }
    static jclinit_NULL_ICON_LAYER(): void {
        IconLayer.jv_NULL_ICON_LAYER = new IconLayer().jinit_IconLayer_3(jnp<NullAnimationFactory | null>(NullAnimationFactory.getFactoryInstance()).getInstance1(0), 0, 0);
    }
    animationInterface: Animation | null = null;

    jfields_IconLayer(): void {
    
    }
    

    jinit_IconLayer_3(animationInterface: Animation | null, width: i32, height: i32): IconLayer {
        if (JThrowable.pending !== null) return this;
        super.jinit_AllBinaryLayer_3(jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING, new Rectangle().jinit_Rectangle_3(jnp<PointFactory | null>(PointFactory.getInstance()).ZERO_ZERO, width, height), ViewPosition.getInstanceD());
        this.jfields_IconLayer(); if (JThrowable.pending !== null) return this;
        this.animationInterface = animationInterface;
        return this;
    }
    

    paint(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        this.animationInterface!.paintXY(graphics, this.x, this.y); if (JThrowable.pending !== null) return;
    }
    

    paintThreed(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        this.animationInterface!.paintThreedXYZ(graphics, this.x, this.y, this.z); if (JThrowable.pending !== null) return;
    }
    

    getAnimationInterface(): Animation | null {
        return this.animationInterface;
    }
}

