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
// package org.allbinary.game.collision
// import org.allbinary.game.configuration.feature.Features
// import org.allbinary.game.configuration.feature.GameFeatureFactory
// import org.allbinary.graphics.opengles.OpenGLFeatureUtil
// import org.allbinary.layer.AllBinaryLayer

@global export class LayerCollisionUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.game.collision.LayerCollisionUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (LayerCollisionUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); LayerCollisionUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        LayerCollisionUtil.jclinitDone = true;
        LayerCollisionUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: LayerCollisionUtil | null = null;
    static get instance(): LayerCollisionUtil | null {
        LayerCollisionUtil.jclinit();
        return LayerCollisionUtil.jv_instance;
    }
    static set instance(value: LayerCollisionUtil | null) {
        LayerCollisionUtil.jclinit();
        LayerCollisionUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        LayerCollisionUtil.jv_instance = new LayerCollisionUtil().jinit_LayerCollisionUtil_0();
    }
    collisionProcessor: CollisionProcessor | null = null;

    jfields_LayerCollisionUtil(): void {
    this.collisionProcessor = null;
    }
    

    static getInstance(): LayerCollisionUtil | null {
        return LayerCollisionUtil.instance;
    }
    

    jinit_LayerCollisionUtil_0(): LayerCollisionUtil {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_LayerCollisionUtil();
        let features: Features | null = Features.getInstance(); if (JThrowable.pending !== null) return this;
        let gameFeatureFactory: GameFeatureFactory | null = GameFeatureFactory.getInstance(); if (JThrowable.pending !== null) return this;
        if (jnp<OpenGLFeatureUtil | null>(OpenGLFeatureUtil.getInstance()).isAnyThreed() && !features!.isFeature(gameFeatureFactory!.COLLISIONS_FORCED_TWO_DIMENSIONAL)) { if (JThrowable.pending !== null) return this;
            { const jt = new CollisionThreedProcessor().jinit_CollisionThreedProcessor_0(); if (JThrowable.pending !== null) return this; this.collisionProcessor = jt; }; if (JThrowable.pending !== null) return this;
        } else { if (JThrowable.pending !== null) return this;
            { const jt = new Collision2DProcessor().jinit_Collision2DProcessor_0(); if (JThrowable.pending !== null) return this; this.collisionProcessor = jt; }; if (JThrowable.pending !== null) return this;
        } if (JThrowable.pending !== null) return this;
        return this;
    }
    

    isCollision(myLayer: AllBinaryLayer | null, myLayer2: AllBinaryLayer | null): bool {
        if (JThrowable.pending !== null) return false;
        return this.collisionProcessor!.isCollision(myLayer, myLayer2);
    }
}

