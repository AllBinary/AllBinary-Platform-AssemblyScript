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
// package org.allbinary.game.displayable.canvas
// import javax.microedition.lcdui.Graphics
// import org.allbinary.image.GameFeatureImageCacheFactory
// import org.allbinary.logic.system.security.licensing.LockedResources
// import org.allbinary.logic.system.security.licensing.LockedUtil
// import org.allbinary.graphics.form.LockablePaintable
// import org.allbinary.graphics.form.ScrollCurrentSelectionForm

@global export class PreGameLockablePaintable extends LockablePaintable {

    jclassName(): string {
        return "org.allbinary.game.displayable.canvas.PreGameLockablePaintable";
    }
    halfWidth: i32 = 0;
    paintableForm: ScrollCurrentSelectionForm | null = null;

    jfields_PreGameLockablePaintable(): void {
    
    
    }
    

    jinit_PreGameLockablePaintable_2(paintableForm: ScrollCurrentSelectionForm | null, lockedIndex: i32): PreGameLockablePaintable {
        if (JThrowable.pending !== null) return this;
        super.jinit_LockablePaintable_1(lockedIndex);
        this.jfields_PreGameLockablePaintable();
        this.paintableForm = paintableForm;
        { const jt = jnp(jnp<ImageCache | null>(GameFeatureImageCacheFactory.getInstance()).getWithKey(jnp<LockedResources | null>(LockedResources.getInstance()).LOCKED_DEMO_GAME_FEATURE_RESOURCE)).getWidth() / 2; if (JThrowable.pending !== null) return this; this.halfWidth = jt; }; if (JThrowable.pending !== null) return this;
        return this;
    }
    

    paint(graphics: Graphics | null, currentIndex: i32, x: i32, y: i32): void {
        if (JThrowable.pending !== null) return;
        if (jnp<LockedUtil | null>(LockedUtil.getInstance()).isLocked() && jnp(this.getPaintableForm()).getSelectedIndex() >= this.getLockedIndex()) { if (JThrowable.pending !== null) return;
            jnp(this.getAnimation()).paintXY(graphics, jnp(this.getPaintableForm()).getDx() - this.halfWidth, jnp(this.getPaintableForm()).getDy() + 34); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    getPaintableForm(): ScrollCurrentSelectionForm | null {
        return this.paintableForm;
    }
}

