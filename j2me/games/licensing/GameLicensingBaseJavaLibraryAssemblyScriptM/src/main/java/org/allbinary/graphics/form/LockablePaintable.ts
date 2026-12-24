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
// package org.allbinary.graphics.form
// import javax.microedition.lcdui.Graphics
// import org.allbinary.animation.Animation
// import org.allbinary.animation.FeaturedAnimationInterfaceFactoryInterfaceFactory
// import org.allbinary.logic.system.security.licensing.LockedResources
// import org.allbinary.logic.system.security.licensing.LockedUtil

@global export class LockablePaintable extends ItemPaintable {

    jclassName(): string {
        return "org.allbinary.graphics.form.LockablePaintable";
    }
    animation: Animation | null = null;
    lockedIndex: i32 = 0;

    jfields_LockablePaintable(): void {
    this.animation = jnp<AnimationInterfaceFactoryInterface | null>(jnp<FeaturedAnimationInterfaceFactoryInterfaceFactory | null>(FeaturedAnimationInterfaceFactoryInterfaceFactory.getInstance()).get(jnp<LockedResources | null>(LockedResources.getInstance()).LOCKED_DEMO_GAME_FEATURE_RESOURCE)).getInstance1(0);
    
    }
    

    jinit_LockablePaintable_1(lockedIndex: i32): LockablePaintable {
        if (JThrowable.pending !== null) return this;
        super.jinit_ItemPaintable_0();
        this.jfields_LockablePaintable();
        this.lockedIndex = lockedIndex;
        return this;
    }
    

    paint(graphics: Graphics | null, currentIndex: i32, x: i32, y: i32): void {
        if (JThrowable.pending !== null) return;
        if (jnp<LockedUtil | null>(LockedUtil.getInstance()).isLocked() && currentIndex >= this.getLockedIndex()) { if (JThrowable.pending !== null) return;
            jnp(this.getAnimation()).paintXY(graphics, x, y); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    getLockedIndex(): i32 {
        return this.lockedIndex;
    }
    

    getAnimation(): Animation | null {
        return this.animation;
    }
}

