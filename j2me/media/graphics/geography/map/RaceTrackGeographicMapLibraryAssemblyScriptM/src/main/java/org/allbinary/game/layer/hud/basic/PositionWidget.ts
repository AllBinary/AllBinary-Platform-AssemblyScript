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
// package org.allbinary.game.layer.hud.basic
// import javax.microedition.lcdui.Graphics
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.game.graphics.hud.BasicHud
// import org.allbinary.graphics.color.BasicColor

//super.paint(graphics, positionString, currentPostString, offset2, offset);
@global export class PositionWidget extends BasicHud {

    jclassName(): string {
        return "org.allbinary.game.layer.hud.basic.PositionWidget";
    }
    position: i32 = 0;
    positionString: string | null = null;

    jfields_PositionWidget(): void {
    this.position = 0;
    this.positionString = jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING;
    }
    

    jinit_PositionWidget_4(position: i32, location: i32, direction: i32, basicColor: BasicColor | null): PositionWidget {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicHud_4(location, direction, 2, basicColor);
        this.jfields_PositionWidget();
        this.updateMaxHeight = 10;
        this.updateMaxWidth = 40;
        return this;
    }
    

    get(): i32 {
        return this.position;
    }
    

    set(position: i32): void {
        if (JThrowable.pending !== null) return;
        this.position = position;
        { const jt = PositionWidget.toString1(this.get()); if (JThrowable.pending !== null) return; this.positionString = jt; }; if (JThrowable.pending !== null) return;
    }
    

    paint(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        super.paintString(graphics, this.positionString); if (JThrowable.pending !== null) return;
    }
    

    static toString1(position: i32): string | null {
        if (JThrowable.pending !== null) return null;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(JInteger.toString1(position)); if (JThrowable.pending !== null) return null;
        if (position == 1) {
            stringBuffer!.append("st"); if (JThrowable.pending !== null) return null;
        } else if (position == 2) {
            stringBuffer!.append("nd"); if (JThrowable.pending !== null) return null;
        } else if (position == 3) {
            stringBuffer!.append("rd"); if (JThrowable.pending !== null) return null;
        } else {
            stringBuffer!.append("th"); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return JObject.jtoString(stringBuffer);
    }
}

