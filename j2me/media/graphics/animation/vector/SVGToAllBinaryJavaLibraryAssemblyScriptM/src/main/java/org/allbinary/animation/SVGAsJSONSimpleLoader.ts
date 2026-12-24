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
// import org.allbinary.graphics.GraphicsStrings
// import org.allbinary.logic.math.PrimitiveIntUtil
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.math.PositionStrings
// import org.allbinary.string.CommonSeps
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD
// import org.json.me.JSONArray
// import org.json.me.JSONException
// import org.json.me.JSONObject

@global export class SVGAsJSONSimpleLoader extends JObject {

    jclassName(): string {
        return "org.allbinary.animation.SVGAsJSONSimpleLoader";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (SVGAsJSONSimpleLoader.jclinitDone) return;
        const jsaved = JThrowable.take(); SVGAsJSONSimpleLoader.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        SVGAsJSONSimpleLoader.jclinitDone = true;
        SVGAsJSONSimpleLoader.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: SVGAsJSONSimpleLoader | null = null;
    static get instance(): SVGAsJSONSimpleLoader | null {
        SVGAsJSONSimpleLoader.jclinit();
        return SVGAsJSONSimpleLoader.jv_instance;
    }
    static set instance(value: SVGAsJSONSimpleLoader | null) {
        SVGAsJSONSimpleLoader.jclinit();
        SVGAsJSONSimpleLoader.jv_instance = value;
    }
    static jclinit_instance(): void {
        SVGAsJSONSimpleLoader.jv_instance = new SVGAsJSONSimpleLoader().jinit_SVGAsJSONSimpleLoader_0();
    }
    graphicsStrings: GraphicsStrings | null = null;
    shapeTypeFactory: ShapeTypeFactory | null = null;
    KEY_SVG: string | null = null;
    KEY_X1: string | null = null;
    KEY_Y1: string | null = null;
    KEY_X2: string | null = null;
    KEY_Y2: string | null = null;
    KEY_CX: string | null = null;
    KEY_CY: string | null = null;
    KEY_R: string | null = null;
    KEY_X: string | null = null;
    KEY_Y: string | null = null;
    ERROR_PARSE_SVG_JSON: string | null = null;
    ERROR_MISSING_KEY_PREFIX: string | null = null;
    ERROR_INVALID_NUMBER_PREFIX: string | null = null;
    ERROR_EXPECTED_OBJECT_PREFIX: string | null = null;
    EMPTY_POINTS: StaticArray<StaticArray<i32> | null> | null = null;
    SHAPE_SEPARATOR: StaticArray<i32> | null = null;
    CIRCLE_SEGMENTS: i32 = 0;

    jfields_SVGAsJSONSimpleLoader(): void {
    this.graphicsStrings = GraphicsStrings.getInstance();
    this.shapeTypeFactory = ShapeTypeFactory.getInstance();
    this.KEY_SVG = "svg";
    this.KEY_X1 = "x1";
    this.KEY_Y1 = "y1";
    this.KEY_X2 = "x2";
    this.KEY_Y2 = "y2";
    this.KEY_CX = "cx";
    this.KEY_CY = "cy";
    this.KEY_R = "r";
    this.KEY_X = jnp<PositionStrings | null>(PositionStrings.getInstance()).X;
    this.KEY_Y = jnp<PositionStrings | null>(PositionStrings.getInstance()).Y;
    this.ERROR_PARSE_SVG_JSON = "Unable to parse SVG JSON";
    this.ERROR_MISSING_KEY_PREFIX = "Missing key: ";
    this.ERROR_INVALID_NUMBER_PREFIX = "Invalid number for key: ";
    this.ERROR_EXPECTED_OBJECT_PREFIX = "Expected object for: ";
    this.EMPTY_POINTS = PrimitiveIntUtil.getTwoDimensionalArrayInstance();
    this.SHAPE_SEPARATOR = StaticArray.fromArray<i32>([1000, 1000]);
    this.CIRCLE_SEGMENTS = 16;
    }

    jinit_SVGAsJSONSimpleLoader_0(): SVGAsJSONSimpleLoader {
        super.jinit_JObject_0();
        this.jfields_SVGAsJSONSimpleLoader();
        return this;
    }
    

    static getInstance(): SVGAsJSONSimpleLoader | null {
        return SVGAsJSONSimpleLoader.instance;
    }
    

    load(svgAsJson: string | null): StaticArray<StaticArray<i32> | null> | null {
        if (JThrowable.pending !== null) return null;
        if (svgAsJson == null) {
            return this.EMPTY_POINTS;
        }
        do {
            let root: JSONObject | null = new JSONObject().jinit_JSONObject_1_String(svgAsJson); if (JThrowable.pending !== null) break;
            let svgValue: Object | null = root!.opt(this.KEY_SVG); if (JThrowable.pending !== null) break;
            let svg: JSONObject | null = (svgValue == null ? root : this.asObject(svgValue, this.KEY_SVG)); if (JThrowable.pending !== null) break;
            let pointVector: BasicArrayList | null = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) break;
            let objectArray: StaticArray<Object | null> | null = svg!.keysAsArray(); if (JThrowable.pending !== null) break;
            let size: i32 = objectArray!.length;
            for (let index: i32 = 0; index < size; index++) {
                let key: string | null = changetype<string | null>(JArrays.get(objectArray, index)); if (JThrowable.pending !== null) break;
                let value: Object | null = svg!.opt(key); if (JThrowable.pending !== null) break;
                if (JString.equals1(this.shapeTypeFactory!.KEY_LINE, key)) { if (JThrowable.pending !== null) break;
                    this.addShapes(pointVector, value, this.shapeTypeFactory!.LINE); if (JThrowable.pending !== null) break;
                } else { if (JThrowable.pending !== null) break; if (JObject.jequals(this.shapeTypeFactory, key)) { if (JThrowable.pending !== null) break;
                    this.addShapes(pointVector, value, this.shapeTypeFactory!.CIRCLE); if (JThrowable.pending !== null) break;
                } else { if (JThrowable.pending !== null) break; if (JString.equals1(this.shapeTypeFactory!.KEY_RECT, key) || JString.equals1(this.shapeTypeFactory!.KEY_RECTANGLE, key)) { if (JThrowable.pending !== null) break;
                    this.addShapes(pointVector, value, this.shapeTypeFactory!.RECTANGLE); if (JThrowable.pending !== null) break;
                } } } if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            { const jrv = this.toPoints(pointVector); if (JThrowable.pending !== null) break; return jrv; }
        } while (false); if (JThrowable.pending != null && JThrowable.pending instanceof JSONException) {
            let e: JSONException | null = changetype<JSONException | null>(JThrowable.take());
            { JThrowable.raise(new JIllegalArgumentException().jinit_JIllegalArgumentException_2(this.ERROR_PARSE_SVG_JSON, e)); return null; }
        } if (JThrowable.pending !== null) return null;
        return null;
    }
    

    addShapes(pointVector: BasicArrayList | null, value: Object | null, shapeType: ShapeType | null): void {
        if (JThrowable.pending !== null) return;
        if ((value instanceof JSONArray)) {
            let array: JSONArray | null = changetype<JSONArray | null>(value);
            let size: i32 = array!.length(); if (JThrowable.pending !== null) return;
            for (let index: i32 = 0; index < size; index++) {
                this.addShape(pointVector, array!.opt(index), shapeType); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } else {
            this.addShape(pointVector, value, shapeType); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    addShape(pointVector: BasicArrayList | null, value: Object | null, shapeType: ShapeType | null): void {
        if (JThrowable.pending !== null) return;
        let shape: JSONObject | null = this.asObject(value, shapeType!.getName()); if (JThrowable.pending !== null) return;
        if (shapeType == this.shapeTypeFactory!.LINE) {
            this.addLine(pointVector, shape); if (JThrowable.pending !== null) return;
        } else if (shapeType == this.shapeTypeFactory!.CIRCLE) {
            this.addCircle(pointVector, shape); if (JThrowable.pending !== null) return;
        } else {
            this.addRectangle(pointVector, shape); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    addLine(pointVector: BasicArrayList | null, line: JSONObject | null): void {
        if (JThrowable.pending !== null) return;
        this.addPoint(pointVector, this.readInt_2(line, this.KEY_X1), this.readInt_2(line, this.KEY_Y1)); if (JThrowable.pending !== null) return;
        this.addPoint(pointVector, this.readInt_2(line, this.KEY_X2), this.readInt_2(line, this.KEY_Y2)); if (JThrowable.pending !== null) return;
        this.addSeparator(pointVector); if (JThrowable.pending !== null) return;
    }
    

    addCircle(pointVector: BasicArrayList | null, circle: JSONObject | null): void {
        if (JThrowable.pending !== null) return;
        let cx: i32 = this.readInt_2(circle, this.KEY_CX); if (JThrowable.pending !== null) return;
        let cy: i32 = this.readInt_2(circle, this.KEY_CY); if (JThrowable.pending !== null) return;
        let radius: i32 = this.readInt_2(circle, this.KEY_R); if (JThrowable.pending !== null) return;
        for (let index: i32 = 0; index <= this.CIRCLE_SEGMENTS; index++) {
            let angle: f64 = (JMath.PI * 2.0 * (<f64>(index))) / (<f64>(this.CIRCLE_SEGMENTS)); if (JThrowable.pending !== null) return;
            let x: i32 = (<i32>(JMath.round((<f64>(cx)) + (JMath.cos(angle) * (<f64>(radius)))))); if (JThrowable.pending !== null) return;
            let y: i32 = (<i32>(JMath.round((<f64>(cy)) + (JMath.sin(angle) * (<f64>(radius)))))); if (JThrowable.pending !== null) return;
            this.addPoint(pointVector, x, y); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.addSeparator(pointVector); if (JThrowable.pending !== null) return;
    }
    

    addRectangle(pointVector: BasicArrayList | null, rectangle: JSONObject | null): void {
        if (JThrowable.pending !== null) return;
        let x: i32 = this.readInt_3(rectangle, this.KEY_X, 0); if (JThrowable.pending !== null) return;
        let y: i32 = this.readInt_3(rectangle, this.KEY_Y, 0); if (JThrowable.pending !== null) return;
        let width: i32 = this.readInt_2(rectangle, this.graphicsStrings!.WIDTH); if (JThrowable.pending !== null) return;
        let height: i32 = this.readInt_2(rectangle, this.graphicsStrings!.HEIGHT); if (JThrowable.pending !== null) return;
        this.addPoint(pointVector, x, y); if (JThrowable.pending !== null) return;
        this.addPoint(pointVector, x + width, y); if (JThrowable.pending !== null) return;
        this.addPoint(pointVector, x + width, y + height); if (JThrowable.pending !== null) return;
        this.addPoint(pointVector, x, y + height); if (JThrowable.pending !== null) return;
        this.addPoint(pointVector, x, y); if (JThrowable.pending !== null) return;
        this.addSeparator(pointVector); if (JThrowable.pending !== null) return;
    }
    

    addPoint(pointVector: BasicArrayList | null, x: i32, y: i32): void {
        if (JThrowable.pending !== null) return;
        pointVector!.add(StaticArray.fromArray<i32>([x, y])); if (JThrowable.pending !== null) return;
    }
    

    addSeparator(pointVector: BasicArrayList | null): void {
        if (JThrowable.pending !== null) return;
        pointVector!.add(StaticArray.fromArray<i32>([JArrays.get(this.SHAPE_SEPARATOR, 0), JArrays.get(this.SHAPE_SEPARATOR, 1)])); if (JThrowable.pending !== null) return;
    }
    

    readInt_2(anyType: JSONObject | null, key: string | null): i32 {
        if (JThrowable.pending !== null) return 0;
        let value: Object | null = anyType!.get(key); if (JThrowable.pending !== null) return 0;
        if (value == null) {
            { JThrowable.raise(new JIllegalArgumentException().jinit_JIllegalArgumentException_1(jstr(this.ERROR_MISSING_KEY_PREFIX) + jstr(key))); return 0; }
        } if (JThrowable.pending !== null) return 0;
        return this.toInt(value, key);
    }
    

    readInt_3(anyType: JSONObject | null, key: string | null, defaultValue: i32): i32 {
        if (JThrowable.pending !== null) return 0;
        do {
            if (jnn(anyType).has(key)) { if (JThrowable.pending !== null) break;
                let value: Object | null = jnn(anyType).get(key); if (JThrowable.pending !== null) break;
                { const jrv = this.toInt(value, key); if (JThrowable.pending !== null) break; return jrv; }
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            e!.printStackTrace(); if (JThrowable.pending !== null) return 0;
        } if (JThrowable.pending !== null) return 0;
        return defaultValue;
    }
    

    toInt(value: Object | null, key: string | null): i32 {
        if (JThrowable.pending !== null) return 0;
        if ((value instanceof JNumber)) {
            return (<i32>(JMath.round((changetype<JNumber | null>(value))!.doubleValue())));
        } if (JThrowable.pending !== null) return 0;
        if ((value instanceof String)) {
            return (<i32>(JMath.round(JDouble.parseDouble(changetype<string | null>(value)))));
        } if (JThrowable.pending !== null) return 0;
        { JThrowable.raise(new JIllegalArgumentException().jinit_JIllegalArgumentException_1(jstr(this.ERROR_INVALID_NUMBER_PREFIX) + jstr(key))); return 0; }
        return 0;
    }
    

    asObject(value: Object | null, name: string | null): JSONObject | null {
        if (JThrowable.pending !== null) return null;
        if ((value instanceof JSONObject)) {
            return changetype<JSONObject | null>(value);
        }
        { JThrowable.raise(new JIllegalArgumentException().jinit_JIllegalArgumentException_1(jstr(this.ERROR_EXPECTED_OBJECT_PREFIX) + jstr(name))); return null; }
        return null;
    }
    

    toPoints(pointVector: BasicArrayList | null): StaticArray<StaticArray<i32> | null> | null {
        if (JThrowable.pending !== null) return null;
        if (pointVector!.size() == 0) { if (JThrowable.pending !== null) return null;
            return this.EMPTY_POINTS;
        } if (JThrowable.pending !== null) return null;
        let points: StaticArray<StaticArray<i32> | null> | null = JArrays.new2<i32>(pointVector!.size(), 2); if (JThrowable.pending !== null) return null;
        for (let index: i32 = 0; (index < pointVector!.size()) && JThrowable.pending === null; index++) {
            let point: StaticArray<i32> | null = changetype<StaticArray<i32> | null>(pointVector!.get(index)); if (JThrowable.pending !== null) return null;
            JArrays.put(points, index, point); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return points;
    }
    

    static main(args: StaticArray<string | null> | null): void {
        if (JThrowable.pending !== null) return;
        let svgAsJson: string | null = jstr(jstr(jstr(jstr(jstr(jstr(jstr(jstr(jstr("{\"svg\": {\n") + jstr("    \"rect\": {\n")) + jstr("        \"width\": 20,\n")) + jstr("        \"fill\": \"#008c00\",\n")) + jstr("        \"height\": 20\n")) + jstr("    },\n")) + jstr("    \"xmlns\": \"http://www.w3.org/2000/svg\",\n")) + jstr("    \"width\": 20,\n")) + jstr("    \"height\": 20\n")) + jstr("}}\n");
        let points: StaticArray<StaticArray<i32> | null> | null = jnp(SVGAsJSONSimpleLoader.getInstance()).load(svgAsJson); if (JThrowable.pending !== null) return;
        let stringBuilder: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
        let size: i32 = points!.length;
        for (let index: i32 = 0; index < size; index++) {
            let size2: i32 = JArrays.lenp(JArrays.get(points, index)); if (JThrowable.pending !== null) return;
            for (let index2: i32 = 0; index2 < size2; index2++) {
                stringBuilder!.appendint((<i32>(JArrays.get(JArrays.get(points, index), index2)))); if (JThrowable.pending !== null) return;
                stringBuilder!.append(jnp<CommonSeps | null>(CommonSeps.getInstance()).COMMA); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        JSystem.println(jstr(JObject.jtoString(stringBuilder))); if (JThrowable.pending !== null) return;
    }
}

