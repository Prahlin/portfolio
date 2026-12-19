"use client";

import Image from "next/image";
import { ChevronDown, ChevronUp } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { useEffect, useId, useRef, useState } from "react";

import ExpandableFlowStacks from "./ExpandableFlowStacks";

type FlowView = "ui" | "ux";

type FlowScreen = {
  aspect: "standard" | "tall";
  caption: string;
  label: "Small" | "Large";
  src: string;
  title: string;
};

type FlowScreenStack = {
  screens: FlowScreen[];
  title: string;
};

type ScreenshotGroup = {
  copy: string;
  stacks: FlowScreenStack[];
  title: string;
};

type ProductFlowRect = {
  height: number;
  opacity?: number;
  width: number;
  x: number;
  y: number;
};

type ProductFlowBox = ProductFlowRect & {
  title: string;
};

type ProductFlowConnector = {
  d: string;
  kind?: "arrow-body" | "hairline";
};

type ProductFlowConnectorSegment = {
  axis: "horizontal" | "vertical";
  from: ProductFlowPoint;
  to: ProductFlowPoint;
};

type ProductFlowConnectorSegmentStyle = CSSProperties & {
  "--flow-connector-left": string;
  "--flow-connector-length": string;
  "--flow-connector-top": string;
};

type ProductFlowArrowStyle = CSSProperties & {
  "--flow-arrow-left": string;
  "--flow-arrow-top": string;
};

type ProductFlowBoxStyle = CSSProperties & {
  "--flow-box-center-left": string;
  "--flow-box-height": string;
  "--flow-box-left": string;
  "--flow-box-opacity"?: number;
  "--flow-box-top": string;
  "--flow-box-width": string;
};

type ProductFlowPoint = {
  x: number;
  y: number;
};

type FlowSwatchStyle = CSSProperties & {
  "--flow-swatch-color": string;
  "--flow-swatch-text": string;
};

type FlowSwatch = {
  hex: string;
  name: string;
  text: string;
};

type FlowSwatchGroup = {
  swatches: [FlowSwatch, FlowSwatch];
  title: string;
  tone: string;
};

type FlowFontSample = {
  className: string;
  name: string;
  text: string;
};

type FlowArtSample = {
  alt: string;
  name: string;
  src: string;
};

type FlowActionSample = FlowArtSample & {
  caption: string;
};

type ProductFlowNavStyle = CSSProperties & {
  "--product-flow-nav-fixed-left": string;
  "--product-flow-nav-fixed-width": string;
  "--product-flow-nav-measured-height": string;
};

type VisualHierarchyBraceTone = "dark" | "light";
type VisualHierarchySectionLineCallout = {
  label: string;
  labelLines?: string[];
  side?: "left" | "right";
  top: string;
};
type VisualHierarchyBraceStack = {
  annotationStyle?: CSSProperties;
  ariaLabel?: string;
  bracePath?: string;
  braceTipTop: string;
  overlayLines?: string[];
  pathOffsetY?: number;
  tone?: VisualHierarchyBraceTone;
};

const visualHierarchyBracePath =
  "M57 34 C31 35 25 58 25 104 L25 306 C25 330 18 342 12 350 L3 360 L12 370 C18 378 25 390 25 414 L25 616 C25 662 31 685 57 686";

const visualHierarchyCompressedBracePath =
  "M57 34 C31 35 25 58 25 104 L25 143 C25 167 18 179 12 187 L3 197 L12 207 C18 215 25 227 25 251 L25 290 C25 336 31 359 57 360";

const visualHierarchyNinetyBracePath =
  "M57 34 C31 35 25 58 25 104 L25 273.4 C25 297.4 18 309.4 12 317.4 L3 327.4 L12 337.4 C18 345.4 25 357.4 25 381.4 L25 550.8 C25 596.8 31 619.8 57 620.8";

const visualHierarchyBraceTipTop = "50%";
const visualHierarchyCompressedBraceTipTop = "27.36%";
const visualHierarchyNinetyBraceTipTop = "54.53%";
const visualHierarchyNinetyBracePathOffsetY = 65.2;
const visualHierarchyPreScrollingFocalBraceTipTop = "54.15%";
const visualHierarchyPreScrollingCompressedBraceTipTop = "33.57%";
const visualHierarchyPreScrollingCompressedBracePathOffsetY = 26.2;
const visualHierarchyVerticalBraceAnnotationStyle: CSSProperties = {
  transform: "translateY(-50%) rotate(-90deg)",
  transformOrigin: "center center",
};

const visualHierarchySectionLineCallouts: VisualHierarchySectionLineCallout[] = [
  { label: "APP HEADER", top: "7.65%" },
  { label: "NAV BAR", top: "17.62%" },
  { label: "HERO", top: "37.04%" },
];

const visualHierarchyViewingAreaLineCallouts: VisualHierarchySectionLineCallout[] = [
  ...visualHierarchySectionLineCallouts,
  { label: "PRODUCT IMAGE", top: "52.76%" },
  { label: "MAIN CONTENT", top: "70.39%" },
  { label: "SHOPPING CART", top: "91.05%" },
];

const visualHierarchySecondaryLineCallouts: VisualHierarchySectionLineCallout[] = [
  { label: "APP HEADER", top: "8.25%" },
  { label: "NAV BAR", top: "30.59%" },
  { label: "HERO", top: "68.23%" },
  { label: "PRODUCT IMAGE", top: "96.49%" },
];

const visualHierarchyTertiaryLineCallouts: VisualHierarchySectionLineCallout[] = [
  { label: "HERO", top: "45.42%" },
  { label: "PRODUCT IMAGE", top: "90.19%" },
];

const visualHierarchyQuaternaryLineCallouts: VisualHierarchySectionLineCallout[] = [
  { label: "PRODUCT IMAGE", top: "32.95%" },
];

const visualHierarchyStepThreeLineCallouts: VisualHierarchySectionLineCallout[] = [
  { label: "NAV BAR", top: "7.76%" },
  { label: "MAIN CONTENT", top: "49.92%" },
  { label: "SHOPPING CART", top: "90.87%" },
];

const visualHierarchyStepFourLineCallouts: VisualHierarchySectionLineCallout[] = [
  { label: "MAIN CONTENT", top: "49.92%" },
  { label: "SHOPPING CART", top: "90.87%" },
];

const visualHierarchyStepFiveLineCallouts: VisualHierarchySectionLineCallout[] = [
  { label: "MAIN CONTENT", top: "50%" },
];

const visualHierarchyShoppingOverlayLineCallouts: VisualHierarchySectionLineCallout[] = [
  { label: "APP HEADER", top: "7.65%" },
  {
    label: "PRODUCT NAV",
    labelLines: ["PRODUCT", "NAV"],
    top: "20.35%",
  },
  { label: "PRODUCT IMAGE", top: "47.78%" },
  {
    label: "ACTION CONTROLS",
    labelLines: ["ACTION", "CONTROLS"],
    top: "68.06%",
  },
  {
    label: "SCREEN NAV",
    labelLines: ["SCREEN", "NAV"],
    top: "90.32%",
  },
];

const visualHierarchyShoppingOverlaySecondaryLineCallouts: VisualHierarchySectionLineCallout[] =
  [
    { label: "SHOP BTN", labelLines: ["SHOP", "BTN"], top: "2.85%" },
    { label: "PROD NAV", labelLines: ["PROD", "NAV"], top: "16.25%" },
    { label: "PROD IMG", labelLines: ["PROD", "IMG"], top: "46.59%" },
    {
      label: "ACT CONT",
      labelLines: ["ACT", "CONT"],
      top: "69.58%",
    },
    {
      label: "SCREEN NAV",
      labelLines: ["SCREEN", "NAV"],
      top: "96.52%",
    },
  ];

const visualHierarchyShoppingOverlayTertiaryLineCallouts: VisualHierarchySectionLineCallout[] =
  [
    { label: "PROD NAV", labelLines: ["PROD", "NAV"], top: "7.30%" },
    { label: "PROD IMG", labelLines: ["PROD", "IMG"], top: "45.27%" },
    {
      label: "ACT CONT",
      labelLines: ["ACT", "CONT"],
      top: "74.63%",
    },
  ];
const visualHierarchyCreamFadeBackground =
  "linear-gradient(180deg, rgba(255, 252, 242, 0.1) 0%, rgba(255, 252, 242, 1) 25%, rgba(255, 252, 242, 1) 75%, rgba(255, 252, 242, 0.1) 100%)";
const visualHierarchyImageFadeMask =
  "linear-gradient(180deg, transparent 0%, black 25%, black 75%, transparent 100%)";
const visualHierarchyStepFourCreamFadeBackground =
  "linear-gradient(180deg, rgba(255, 252, 242, 0.02) 0%, rgba(255, 252, 242, 0.02) 5.5%, rgba(255, 252, 242, 0.28) 8.5%, rgba(255, 252, 242, 1) 10.5%, rgba(255, 252, 242, 1) 97.6%, rgba(255, 252, 242, 0.1) 100%)";
const visualHierarchyStepFourImageFadeMask =
  "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0) 5.5%, rgba(0, 0, 0, 0.28) 8.5%, rgb(0, 0, 0) 10.5%, rgb(0, 0, 0) 97.6%, rgba(0, 0, 0, 0) 100%)";
const visualHierarchySecondaryCreamFadeBackground =
  "linear-gradient(180deg, rgba(255, 252, 242, 0.1) 0%, rgba(255, 252, 242, 1) 25%, rgba(255, 252, 242, 1) 92%, rgba(255, 252, 242, 0.1) 100%)";
const visualHierarchySecondaryImageFadeMask =
  "linear-gradient(180deg, transparent 0%, black 25%, black 92%, transparent 100%)";
const visualHierarchyTertiaryCreamFadeBackground =
  "linear-gradient(180deg, rgba(255, 252, 242, 0.1) 0%, rgba(255, 252, 242, 1) 25%, rgba(255, 252, 242, 1) 82%, rgba(255, 252, 242, 0.1) 100%)";
const visualHierarchyTertiaryImageFadeMask =
  "linear-gradient(180deg, transparent 0%, black 25%, black 82%, transparent 100%)";
const visualHierarchyQuaternaryCreamFadeBackground =
  "radial-gradient(ellipse 45.1% 27% at 50% 31%, rgba(255, 252, 242, 1) 0%, rgba(255, 252, 242, 1) 20%, rgba(255, 252, 242, 0.97) 30%, rgba(255, 252, 242, 0.82) 44%, rgba(255, 252, 242, 0.6) 60%, rgba(255, 252, 242, 0.34) 78%, transparent 100%)";
const visualHierarchyQuaternaryImageFadeMask: CSSProperties["maskImage"] =
  undefined;

const visualHierarchyStepFourBraceStacks: VisualHierarchyBraceStack[] = [
  {
    bracePath: visualHierarchyBracePath,
    braceTipTop: visualHierarchyBraceTipTop,
    overlayLines: ["Focal Point"],
    tone: "light",
  },
];

const visualHierarchyStepFiveBraceStacks: VisualHierarchyBraceStack[] = [
  {
    bracePath: visualHierarchyNinetyBracePath,
    braceTipTop: visualHierarchyNinetyBraceTipTop,
    overlayLines: ["Focal Point"],
    pathOffsetY: visualHierarchyNinetyBracePathOffsetY,
    tone: "light",
  },
];

const visualHierarchyPreScrollingFocalBraceStacks: Record<
  string,
  VisualHierarchyBraceStack[]
> = {
  "Step 1b": [
    {
      bracePath: visualHierarchyBracePath,
      braceTipTop: visualHierarchyPreScrollingFocalBraceTipTop,
      annotationStyle: visualHierarchyVerticalBraceAnnotationStyle,
      overlayLines: ["Focal Point"],
      tone: "light",
    },
  ],
  "Step 1c": [
    {
      bracePath: visualHierarchyBracePath,
      braceTipTop: visualHierarchyPreScrollingFocalBraceTipTop,
      annotationStyle: visualHierarchyVerticalBraceAnnotationStyle,
      overlayLines: ["Focal Point"],
      tone: "light",
    },
  ],
  "Step 1d": [
    {
      bracePath: visualHierarchyCompressedBracePath,
      braceTipTop: visualHierarchyPreScrollingCompressedBraceTipTop,
      annotationStyle: visualHierarchyVerticalBraceAnnotationStyle,
      overlayLines: ["Focal Point"],
      pathOffsetY: visualHierarchyPreScrollingCompressedBracePathOffsetY,
      tone: "light",
    },
  ],
};

const visualHierarchyAnnotationStyle: CSSProperties = {
  color: "#3c3b3a",
  display: "grid",
  fontFamily:
    '"Alla Vostra TT Fors", Inter, ui-sans-serif, system-ui, sans-serif',
  fontSize: "42px",
  fontWeight: 520,
  left: "50%",
  letterSpacing: 0,
  lineHeight: 1.06,
  pointerEvents: "none",
  position: "absolute",
  textAlign: "center",
  textShadow: "0 1px 2px rgba(255, 252, 242, 0.28)",
  top: "73.6%",
  transform: "translate(-50%, -50%)",
  whiteSpace: "nowrap",
  zIndex: 2,
};

const visualHierarchyFocalPointAnnotationStyle: CSSProperties = {
  ...visualHierarchyAnnotationStyle,
  color: "#ffffff",
  textShadow:
    "-1px 0 #111111, 0 1px #111111, 1px 0 #111111, 0 -1px #111111",
  WebkitTextStroke: "0.8px #111111",
};

const placeholderSteps = ["Step 1", "Step 2", "Step 3", "Step 4", "Step 5"];
const visualHierarchySteps = [
  "Step 1",
  "Step 1b",
  "Step 1c",
  "Step 1d",
  "Step 3",
  "Step 4",
  "Step 5",
  "Step 6",
  "Step 6b",
  "Step 6c",
];
const visualHierarchyFocusTitles = [
  "PRIMARY",
  "SECONDARY",
  "TERTIARY",
  "QUATERNARY",
] as const;
const visualHierarchyFocusRows = [
  ["Step 1", "Step 1b", "Step 1c", "Step 1d"],
  ["Step 3", "Step 4", "Step 5"],
  ["Step 6", "Step 6b", "Step 6c"],
] as const;
const visualHierarchyRowLabels = [
  "PRE-SCROLLING",
  "ON-SCROLLING",
  "DURING SHOPPING",
] as const;
const visualHierarchyRowGroups = visualHierarchyFocusRows.map(
  (steps, index) => ({
    label: visualHierarchyRowLabels[index] ?? "",
    steps,
  }),
);
const visualHierarchyStepTitles: Record<string, string> = Object.fromEntries(
  visualHierarchyFocusRows.flatMap((steps) =>
    steps.map((step, index) => [
      step,
      visualHierarchyFocusTitles[index] ?? step,
    ]),
  ),
);
const colorsAndThemingSwatchGroups: Record<string, FlowSwatchGroup> = {
  "Step 1": {
    swatches: [
      { hex: "#FFFCF2", name: "Quarter Pearl Lusta", text: "#111111" },
      { hex: "#F7B967", name: "Rajah", text: "#111111" },
    ],
    title: "Primaries",
    tone: "primary",
  },
  "Step 2": {
    swatches: [
      { hex: "#7B5C33", name: "Breen", text: "#FFFCF2" },
      { hex: "#FFFFFF", name: "White", text: "#111111" },
    ],
    title: "Accents",
    tone: "accent",
  },
  "Step 3": {
    swatches: [
      { hex: "#111111", name: "Cod Gray", text: "#FFFCF2" },
      { hex: "#3C3B3A", name: "Tuatara", text: "#FFFCF2" },
    ],
    title: "Neutrals",
    tone: "neutral",
  },
};
const colorsAndThemingStepTitles = Object.fromEntries(
  Object.entries(colorsAndThemingSwatchGroups).map(([step, group]) => [
    step,
    group.title,
  ]),
);
const typographyAndSpacingSteps = ["Step 1", "Step 2"];
const typographyAndSpacingStepTitles = { "Step 1": "Fonts" };
const typographyFontSamples: [FlowFontSample, FlowFontSample] = [
  {
    className: "flow-font-sample-dream-avenue",
    name: "Dream Avenue",
    text: "Dream Avenue",
  },
  {
    className: "flow-font-sample-tt-fors",
    name: "TT Fors",
    text: "TT Fors",
  },
];
const iconographyAndImageryStepTitles = {
  "Step 1": "Original Hero",
  "Step 2": "Original Photography",
  "Step 3": "Original Art",
  "Step 4": "Original Icons",
};
const iconographyAndImagerySteps = Object.keys(iconographyAndImageryStepTitles);
const originalArtSamples: FlowArtSample[] = [
  {
    alt: "Alla Vostra truck original art",
    name: "Speedy Delivery",
    src: "/images/alla-vostra/truck1_square_whitefill.png",
  },
  {
    alt: "Alla Vostra bargain original art",
    name: "Great Deal",
    src: "/images/alla-vostra/bargain_square_whitefill.png",
  },
  {
    alt: "Alla Vostra SoFlo original art",
    name: "Local Availability",
    src: "/images/alla-vostra/soflo_square.png",
  },
];
const originalPhotographySamples: FlowArtSample[] = [
  {
    alt: "Alla Vostra Piccola grazing board",
    name: "Product #1",
    src: "/images/alla-vostra/piccola-product.png",
  },
  {
    alt: "Alla Vostra Sei Perfetto grazing board",
    name: "Product #2",
    src: "/images/alla-vostra/sei-perfetto-product.png",
  },
  {
    alt: "Alla Vostra Buon Natale grazing board",
    name: "Product #3",
    src: "/images/alla-vostra/buon-natale-product.png",
  },
];
const stickyButtonIconSamples = [
  { kind: "cart", name: "Shopping Cart" },
  { kind: "tutorial", name: "Tutorial" },
  { kind: "close", name: "Close" },
] as const;
const navigationActionStepTitles = {
  "Step 1": "Header CTA",
  "Step 2": "Overlay Nav",
  "Step 3": "Overlay Return",
  "Step 4": "Product Nav",
};
const navigationActionSteps = Object.keys(navigationActionStepTitles);
const navigationActionSamplesByStep: Record<string, FlowActionSample[]> = {
  "Step 1": [
    {
      alt: "Alla Vostra app header SHOP button",
      caption: "Navigate to Shop Preview Screen",
      name: "SHOP",
      src: "/images/alla-vostra/ui-assets/header-shop.png",
    },
    {
      alt: "Alla Vostra Shop preview action button",
      caption: "Begin the Shopping Process",
      name: "Shop",
      src: "/images/alla-vostra/ui-assets/shop-preview.png",
    },
  ],
  "Step 2": [
    {
      alt: "Alla Vostra bottom overlay previous button",
      caption: "Bottom overlay previous button.",
      name: "Left Nav",
      src: "/images/alla-vostra/ui-assets/overlay-nav-left.png",
    },
    {
      alt: "Alla Vostra bottom overlay next button",
      caption: "Bottom overlay next button.",
      name: "Right Nav",
      src: "/images/alla-vostra/ui-assets/overlay-nav-right.png",
    },
  ],
  "Step 3": [
    {
      alt: "Alla Vostra Products overlay return button",
      caption: "Products overlay return button.",
      name: "Products",
      src: "/images/alla-vostra/ui-assets/overlay-center-products.png",
    },
    {
      alt: "Alla Vostra Cart overlay return button",
      caption: "Cart overlay return button.",
      name: "Cart",
      src: "/images/alla-vostra/ui-assets/overlay-center-cart.png",
    },
  ],
  "Step 4": [
    {
      alt: "Alla Vostra active product navigation tab",
      caption: "Active product navigation tab.",
      name: "Active Tab",
      src: "/images/alla-vostra/ui-assets/product-tab-active.png",
    },
    {
      alt: "Alla Vostra inactive product navigation tab",
      caption: "Inactive product navigation tab.",
      name: "Inactive Tab",
      src: "/images/alla-vostra/ui-assets/product-tab-inactive.png",
    },
    {
      alt: "Alla Vostra product image previous chevron",
      caption: "Product image previous chevron.",
      name: "Image Prev",
      src: "/images/alla-vostra/ui-assets/product-image-prev.png",
    },
    {
      alt: "Alla Vostra product image next chevron",
      caption: "Product image next chevron.",
      name: "Image Next",
      src: "/images/alla-vostra/ui-assets/product-image-next.png",
    },
  ],
};
const controlsAndInputsStepTitles = {
  "Step 1": "Add (This) Item",
  "Step 2": "Edit Quantity",
  "Step 3": "Remove Item",
  "Step 4": "Add (Any) Item",
  "Step 5": "Proceed To Checkout",
};
const controlsAndInputsSteps = Object.keys(controlsAndInputsStepTitles);
const controlsAndInputsSamplesByStep: Record<string, FlowActionSample[]> = {
  "Step 1": [
    {
      alt: "Alla Vostra green ADD product button",
      caption: "High Visibility = Item Not Yet Added",
      name: "Before Added",
      src: "/images/alla-vostra/ui-assets/product-add.png",
    },
    {
      alt: "Alla Vostra low-visibility ADD product button after tap",
      caption: "Low Visibility = Item Successfully Added",
      name: "After Added",
      src: "/images/alla-vostra/ui-assets/product-add-tapped.png",
    },
  ],
  "Step 2": [
    {
      alt: "Alla Vostra quantity counter control",
      caption: "High Visibility = No Quantity Set",
      name: "Before Set",
      src: "/images/alla-vostra/ui-assets/product-counter-high-vis.png",
    },
    {
      alt: "Alla Vostra low-visibility quantity counter control at zero",
      caption: "Low Visibility = Quantity Set",
      name: "After Set",
      src: "/images/alla-vostra/ui-assets/product-counter-low-vis.png",
    },
  ],
  "Step 3": [
    {
      alt: "Alla Vostra red remove product button",
      caption: "Remove Item From Cart",
      name: "Remove Item",
      src: "/images/alla-vostra/ui-assets/cart-remove.png",
    },
  ],
  "Step 4": [
    {
      alt: "Alla Vostra cart Add items button",
      caption: "High Visibility = Few (Or No) Items Have Been Added To Cart",
      name: "Before Added",
      src: "/images/alla-vostra/ui-assets/cart-add-items.png",
    },
    {
      alt: "Alla Vostra low-visibility cart Add items button",
      caption: "Low Visibility = All Items Already Added To Cart",
      name: "After Added",
      src: "/images/alla-vostra/ui-assets/cart-add-items-low-vis.png",
    },
  ],
  "Step 5": [
    {
      alt: "Alla Vostra cart checkout button",
      caption: "High Visibility = Checkout Enabled (One Or More Items In Cart)",
      name: "Checkout Allowed",
      src: "/images/alla-vostra/ui-assets/cart-checkout.png",
    },
    {
      alt: "Alla Vostra low-visibility cart checkout button",
      caption: "Low Visibility = Checkout Disabled (No Items In Cart)",
      name: "Checkout Disallowed",
      src: "/images/alla-vostra/ui-assets/cart-checkout-low-vis.png",
    },
  ],
};
const uiBlueprintSections = [
  {
    copy: "Cream, citrus, and earthy tones shape an artisanal identity.",
    stage: "00",
    title: "Colors & Theming",
  },
  {
    copy:
      "Expressive typography and measured spacing create a clear reading rhythm.",
    stage: "01",
    title: "Typography & Spacing",
  },
  {
    copy:
      "Original photography, artwork, and icons create a cohesive visual language.",
    stage: "02",
    title: "Icons & Imagery",
  },
  {
    copy:
      "Purposeful navigation keeps customers oriented without interrupting discovery.",
    stage: "03",
    title: "Navigations",
  },
  {
    copy:
      "State-aware controls make adding, editing, and checking out feel immediate.",
    stage: "04",
    title: "Controls & Inputs",
  },
  {
    copy:
      "Deliberate focal points guide attention throughout the shopping journey.",
    stage: "05",
    title: "Visual Hierarchy",
  },
];
const flowCoordinateFrame = { height: 1648, width: 807.2, x: 122.8, y: 270 };
const flowPanelRect: ProductFlowRect = {
  height: flowCoordinateFrame.height,
  width: flowCoordinateFrame.width,
  x: flowCoordinateFrame.x,
  y: flowCoordinateFrame.y,
};
const productFlowRails: ProductFlowBox[] = [
  { height: 252.7, title: "Tutorial", width: 86.4, x: 122.8, y: 281 },
  { height: 252.7, title: "Browse", width: 86.4, x: 122.8, y: 555.7 },
  { height: 252.7, opacity: 0.86, title: "Shop", width: 86.4, x: 122.8, y: 830.3 },
  { height: 252.7, opacity: 0.76, title: "Cart", width: 86.4, x: 122.8, y: 1105 },
  { height: 252.7, opacity: 0.66, title: "CHECKOUT", width: 86.4, x: 122.8, y: 1379.7 },
  { height: 252.7, opacity: 0.48, title: "Confirmation", width: 86.4, x: 122.8, y: 1654.3 },
];
const productFlowNodes: ProductFlowBox[] = [
  { height: 84, title: "Step 1", width: 122.5, x: 276.8, y: 322.2 },
  { height: 84, title: "Step 2", width: 125.2, x: 492.4, y: 322.2 },
  { height: 84, title: "Step 3", width: 125.8, x: 709.1, y: 322.2 },
  { height: 84, title: "Step 4", width: 126.3, x: 600.4, y: 430.5 },
  { height: 84, title: "Step 5", width: 125.8, x: 383.6, y: 430.5 },
  { height: 84, title: "Home", width: 119.8, x: 318.1, y: 583.2 },
  { height: 84, title: "Products", width: 154.7, x: 403.7, y: 715.8 },
  { height: 84, title: "About Us", width: 155.3, x: 506.4, y: 583.2 },
  { height: 84, title: "Contact", width: 142.8, x: 615.6, y: 715.8 },
  { height: 84, title: "SHOP", width: 112, x: 511, y: 904 },
  { height: 84, title: "Tutorial", width: 139.7, x: 271.1, y: 1178.7 },
  { height: 84, title: "Shop", width: 157.8, x: 502.1, y: 1178.7 },
  { height: 84, title: "Cart", width: 103.8, x: 769.1, y: 1178.7 },
  { height: 84, title: "Contact", width: 142.8, x: 244.6, y: 1411.1 },
  { height: 84, title: "Address", width: 146.4, x: 473.8, y: 1411.1 },
  { height: 84, title: "Date & Time", width: 184.9, x: 705.6, y: 1411.1 },
  { height: 84, title: "Payment", width: 238.9, x: 447.6, y: 1525.6 },
  { height: 84, title: "Order Confirmed", width: 237.7, x: 448.2, y: 1738.7 },
];
const productFlowConnectors: ProductFlowConnector[] = [
  { d: "M399.3 364.2H486.4" },
  { d: "M617.6 364.2H703.1" },
  { d: "M772 406.2V472.5H732.6" },
  { d: "M600.4 472.5H515.4" },
  { d: "M446.5 514.5V544.7H378V577.2" },
  { d: "M378 667.2V946H511" },
  { d: "M481 799.8V866.7H545V898" },
  { d: "M584 667.2V866.7H589V898" },
  { d: "M687 799.8V946H623" },
  { d: "M378 583.2V551.8", kind: "arrow-body" },
  { d: "M567 988V1094", kind: "arrow-body" },
  { d: "M567 1094H341V1172.7" },
  { d: "M567 1094H581V1172.7" },
  { d: "M567 1094H821V1172.7" },
  { d: "M410.8 1220.7H496.1" },
  { d: "M659.9 1220.7H763.1" },
  { d: "M821 1262.7V1368.7H316V1408.1" },
  { d: "M387.4 1453.1H467.8" },
  { d: "M620.2 1453.1H699.6" },
  { d: "M798 1495.1V1513.9H567V1519.6" },
  { d: "M567 1609.6V1732.7" },
  { d: "M204 544.7H930", kind: "hairline" },
  { d: "M204 819.3H930", kind: "hairline" },
  { d: "M204 1094H930", kind: "hairline" },
  { d: "M204 1368.7H930", kind: "hairline" },
  { d: "M204 1643.3H930", kind: "hairline" },
];
const narrowFlowQuery = "(max-width: 720px)";

function getFlowXPercent(x: number) {
  return ((x - flowCoordinateFrame.x) / flowCoordinateFrame.width) * 100;
}

function getFlowYPercent(y: number) {
  return ((y - flowCoordinateFrame.y) / flowCoordinateFrame.height) * 100;
}

function getFlowBoxStyle(box: ProductFlowRect): ProductFlowBoxStyle {
  return {
    "--flow-box-center-left": `${getFlowXPercent(box.x + box.width / 2)}%`,
    "--flow-box-height": `${(box.height / flowCoordinateFrame.height) * 100}%`,
    "--flow-box-left": `${getFlowXPercent(box.x)}%`,
    "--flow-box-opacity": box.opacity ?? 1,
    "--flow-box-top": `${getFlowYPercent(box.y)}%`,
    "--flow-box-width": `${(box.width / flowCoordinateFrame.width) * 100}%`,
  };
}

function getFlowConnectorSegments(d: string): ProductFlowConnectorSegment[] {
  const tokens = d.match(/[A-Z]|-?\d+(?:\.\d+)?/g) ?? [];
  const segments: ProductFlowConnectorSegment[] = [];
  let command = "";
  let current: ProductFlowPoint = { x: 0, y: 0 };
  let index = 0;

  const readNumber = () => Number(tokens[index++]);

  while (index < tokens.length) {
    const token = tokens[index++];

    if (/^[A-Z]$/.test(token)) {
      command = token;
    } else {
      index -= 1;
    }

    if (command === "M") {
      current = { x: readNumber(), y: readNumber() };
    }

    if (command === "H") {
      const next = { x: readNumber(), y: current.y };
      segments.push({ axis: "horizontal", from: current, to: next });
      current = next;
    }

    if (command === "V") {
      const next = { x: current.x, y: readNumber() };
      segments.push({ axis: "vertical", from: current, to: next });
      current = next;
    }
  }

  return segments;
}

function getFlowConnectorSegmentStyle(
  segment: ProductFlowConnectorSegment,
): ProductFlowConnectorSegmentStyle {
  if (segment.axis === "horizontal") {
    return {
      "--flow-connector-left": `${getFlowXPercent(
        Math.min(segment.from.x, segment.to.x),
      )}%`,
      "--flow-connector-length": `${
        (Math.abs(segment.to.x - segment.from.x) / flowCoordinateFrame.width) *
        100
      }%`,
      "--flow-connector-top": `${getFlowYPercent(segment.from.y)}%`,
    };
  }

  return {
    "--flow-connector-left": `${getFlowXPercent(segment.from.x)}%`,
    "--flow-connector-length": `${
      (Math.abs(segment.to.y - segment.from.y) / flowCoordinateFrame.height) *
      100
    }%`,
    "--flow-connector-top": `${getFlowYPercent(
      Math.min(segment.from.y, segment.to.y),
    )}%`,
  };
}

function getFlowConnectorArrowDirection(segment: ProductFlowConnectorSegment) {
  if (segment.axis === "horizontal") {
    return segment.to.x >= segment.from.x ? "right" : "left";
  }

  return segment.to.y >= segment.from.y ? "down" : "up";
}

function getFlowConnectorArrowStyle(
  segment: ProductFlowConnectorSegment,
): ProductFlowArrowStyle {
  return {
    "--flow-arrow-left": `${getFlowXPercent(segment.to.x)}%`,
    "--flow-arrow-top": `${getFlowYPercent(segment.to.y)}%`,
  };
}

function useIsNarrowFlowLayout() {
  const [isNarrowFlowLayout, setIsNarrowFlowLayout] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(narrowFlowQuery);
    const handleChange = () => setIsNarrowFlowLayout(mediaQuery.matches);

    handleChange();
    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  return isNarrowFlowLayout;
}

function SectionHeading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="section-heading">
      <p>{kicker}</p>
      <h2>{title}</h2>
    </div>
  );
}

function ProductFlowDiagramTable() {
  return (
    <figure
      aria-label="Alla Vostra product flow diagram"
      className="flow-primary-visual flow-chart-mockup flow-chart-table-mockup"
    >
      <div className="flow-table-frame">
        <div className="flow-diagram-background-plane" aria-hidden>
          <span
            className="flow-diagram-panel-plane"
            style={getFlowBoxStyle(flowPanelRect)}
          />
        </div>

        <div className="flow-diagram-coordinate-plane" aria-hidden>
          <div className="flow-diagram-connector-layer">
            {productFlowConnectors.flatMap((connector) =>
              getFlowConnectorSegments(connector.d).map((segment, index) => (
                <span
                  className={`flow-diagram-connector-segment flow-diagram-connector-segment-${segment.axis} flow-diagram-connector-segment-${
                    connector.kind ?? "arrow"
                  }`}
                  key={`${connector.d}-${index}`}
                  style={getFlowConnectorSegmentStyle(segment)}
                />
              )),
            )}
            {productFlowConnectors.map((connector) => {
              const segments = getFlowConnectorSegments(connector.d);
              const finalSegment = segments.at(-1);

              if (!finalSegment || connector.kind) {
                return null;
              }

              const direction = getFlowConnectorArrowDirection(finalSegment);

              return (
                <span
                  className={`flow-diagram-arrowhead flow-diagram-arrowhead-${direction}`}
                  key={`${connector.d}-arrowhead`}
                  style={getFlowConnectorArrowStyle(finalSegment)}
                />
              );
            })}
          </div>
          {productFlowRails.map((rail) => (
            <span
              className={`flow-diagram-rail flow-diagram-rail-${rail.title.toLowerCase()}`}
              key={rail.title}
              style={getFlowBoxStyle(rail)}
            >
              <span>{rail.title}</span>
            </span>
          ))}
          {productFlowNodes.map((node) => (
            <span
              className="flow-diagram-node"
              key={`${node.title}-${node.x}-${node.y}`}
              style={getFlowBoxStyle(node)}
            >
              {node.title.split("\n").map((line) => (
                <span className="flow-diagram-node-line" key={line}>
                  {line}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </figure>
  );
}

function PlaceholderScreen({
  className = "",
  frameStyle,
  imageAlt,
  imageSrc,
  imageStyle,
  imageUnoptimized,
  label,
  protectedImageOverlay,
  overlayStyle,
  overlayLines,
  bracePath = visualHierarchyBracePath,
  braceTipTop = visualHierarchyBraceTipTop,
  extraBraceStacks = [],
  sectionLineCallouts = visualHierarchySectionLineCallouts,
  showCaption = true,
  showScreenLabel = true,
  showVisualHierarchySectionLines,
  step,
  style,
  useComposedScreenshotPreview,
  useVisualHierarchyFramePair,
  visualHierarchyBraceTone,
}: {
  className?: string;
  frameStyle?: CSSProperties;
  imageAlt?: string;
  imageSrc?: string;
  imageStyle?: CSSProperties;
  imageUnoptimized?: boolean;
  label: "Small" | "Large";
  protectedImageOverlay?: {
    alt: string;
    imageStyle?: CSSProperties;
    sizes?: string;
    src: string;
    style: CSSProperties;
    unoptimized?: boolean;
  };
  overlayStyle?: CSSProperties;
  overlayLines?: string[];
  bracePath?: string;
  braceTipTop?: string;
  extraBraceStacks?: VisualHierarchyBraceStack[];
  sectionLineCallouts?: VisualHierarchySectionLineCallout[];
  showCaption?: boolean;
  showScreenLabel?: boolean;
  showVisualHierarchySectionLines?: boolean;
  step: string;
  style?: CSSProperties;
  useComposedScreenshotPreview?: boolean;
  useVisualHierarchyFramePair?: boolean;
  visualHierarchyBraceTone?: VisualHierarchyBraceTone;
}) {
  const usesVisualHierarchyFramePair =
    useVisualHierarchyFramePair || Boolean(visualHierarchyBraceTone);
  const aspect = label === "Small" ? "standard" : "tall";
  const frameClassName = [
    "flow-image-frame",
    imageSrc ? "" : "flow-placeholder-frame",
  ]
    .filter(Boolean)
    .join(" ");
  const screenClassName = [
    "flow-screen",
    "flow-screen-compact",
    `flow-screen-${aspect}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");
  const annotationStyle = overlayStyle ?? visualHierarchyAnnotationStyle;
  const annotationElement = overlayLines ? (
    <span className="flow-visual-hierarchy-annotation" style={annotationStyle}>
      {overlayLines.map((line) => (
        <span key={line}>{line}</span>
      ))}
    </span>
  ) : null;
  const renderExternalAnnotationElement = (
    lines: string[] | undefined,
    top: string,
    key?: string,
    styleOverride?: CSSProperties,
  ) =>
    lines ? (
      <span
        className="flow-visual-hierarchy-annotation flow-visual-hierarchy-external-annotation"
        key={key}
        style={
          {
            ...annotationStyle,
            left: "auto",
            right: "calc(100% + 8px)",
            textAlign: "right",
            top,
            transform: "translateY(-50%)",
            ...styleOverride,
          } as CSSProperties
        }
      >
        {lines.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </span>
    ) : null;
  const externalAnnotationElement = renderExternalAnnotationElement(
    overlayLines,
    braceTipTop,
  );
  const renderBraceElement = ({
    ariaLabel,
    currentBracePath,
    currentTone,
    key,
    pathOffsetY,
  }: {
    ariaLabel: string;
    currentBracePath: string;
    currentTone: VisualHierarchyBraceTone;
    key?: string;
    pathOffsetY?: number;
  }) => (
    <span
      aria-hidden="true"
      className="flow-visual-hierarchy-brace-wrap"
      key={key}
    >
      <svg
        aria-label={ariaLabel}
        className={`flow-visual-hierarchy-brace flow-visual-hierarchy-brace-${currentTone}`}
        focusable="false"
        preserveAspectRatio="xMidYMid meet"
        viewBox="0 0 70 720"
      >
        <g
          transform={
            pathOffsetY ? `translate(0 ${pathOffsetY})` : undefined
          }
        >
          <path
            className="flow-visual-hierarchy-brace-path flow-visual-hierarchy-brace-outline"
            d={currentBracePath}
          />
          <path
            className="flow-visual-hierarchy-brace-path flow-visual-hierarchy-brace-line"
            d={currentBracePath}
          />
        </g>
      </svg>
    </span>
  );
  const extraBraceStackElements =
    extraBraceStacks.length > 0
      ? extraBraceStacks.flatMap((stack, index) => {
          const stackLabel =
            stack.overlayLines?.join(" ") ??
            stack.ariaLabel ??
            `Visual hierarchy brace ${index + 1}`;
          const stackKey = stackLabel.toLowerCase().replace(/\s+/g, "-");

          return [
            renderBraceElement({
              ariaLabel: stackLabel,
              currentBracePath: stack.bracePath ?? bracePath,
              currentTone: stack.tone ?? visualHierarchyBraceTone ?? "light",
              key: `${stackKey}-brace`,
              pathOffsetY: stack.pathOffsetY,
            }),
            renderExternalAnnotationElement(
              stack.overlayLines,
              stack.braceTipTop,
              `${stackKey}-label`,
              stack.annotationStyle,
            ),
          ];
        })
      : null;
  const renderSectionLinesElement = (
    side: "left" | "right",
    callouts: VisualHierarchySectionLineCallout[],
  ) =>
    callouts.length > 0 ? (
      <span
        className={`flow-visual-hierarchy-section-lines flow-visual-hierarchy-section-lines-${side}`}
      >
        {callouts.map((callout) => {
          const labelLines = callout.labelLines ?? callout.label.split(" ");
          const shouldWrapLabel = labelLines.length > 1;

          return (
            <span
              className="flow-visual-hierarchy-section-line"
              key={callout.label}
              style={
                { "--flow-section-line-top": callout.top } as CSSProperties
              }
            >
              <span
                className={[
                  "flow-visual-hierarchy-section-label",
                  shouldWrapLabel
                    ? "flow-visual-hierarchy-section-label-wrapped"
                    : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                {shouldWrapLabel
                  ? labelLines.map((line) => (
                      <span
                        className="flow-visual-hierarchy-section-label-word"
                        key={line}
                      >
                        {line}
                      </span>
                    ))
                  : callout.label}
              </span>
            </span>
          );
        })}
      </span>
    ) : null;
  const sectionLinesElement =
    visualHierarchyBraceTone || showVisualHierarchySectionLines ? (
      <>
        {renderSectionLinesElement(
          "left",
          sectionLineCallouts.filter((callout) => callout.side === "left"),
        )}
        {renderSectionLinesElement(
          "right",
          sectionLineCallouts.filter((callout) => callout.side !== "left"),
        )}
      </>
    ) : null;
  const useProtectedImageComposition = Boolean(protectedImageOverlay);
  const frameElement = (
    <div
      className={frameClassName}
      data-screenshot-preview-composition={
        useComposedScreenshotPreview && !useProtectedImageComposition
          ? true
          : undefined
      }
      style={frameStyle}
    >
      {imageSrc ? (
        <Image
          alt={imageAlt ?? `${step} ${label} screenshot`}
          data-screenshot-preview
          fill
          sizes="(max-width: 720px) calc(min(84vw, 292px) + 12px), 318px"
          style={imageStyle}
          src={imageSrc}
          unoptimized={imageUnoptimized}
        />
      ) : (
        <span>Screenshot pending</span>
      )}
      {protectedImageOverlay ? (
        <span
          aria-hidden="true"
          className="flow-protected-image-cutout"
          style={
            {
              ...protectedImageOverlay.style,
              background: "#fffcf2",
              display: "block",
              maskPosition: "center center",
              maskRepeat: "no-repeat",
              maskSize: "contain",
              pointerEvents: "none",
              position: "absolute",
              WebkitMaskImage: `url(${protectedImageOverlay.src})`,
              WebkitMaskPosition: "center center",
              WebkitMaskRepeat: "no-repeat",
              WebkitMaskSize: "contain",
              maskImage: `url(${protectedImageOverlay.src})`,
              zIndex: 2,
            } as CSSProperties
          }
        />
      ) : null}
      {visualHierarchyBraceTone ? null : annotationElement}
    </div>
  );
  const composedFrameElement = protectedImageOverlay ? (
    <div
      className="flow-protected-image-composition"
      data-screenshot-preview-composition={
        useComposedScreenshotPreview ? true : undefined
      }
    >
      {frameElement}
      <span
        aria-hidden="true"
        className="flow-protected-image-overlay"
        style={protectedImageOverlay.style}
      >
        <Image
          alt={protectedImageOverlay.alt}
          fill
          sizes={
            protectedImageOverlay.sizes ??
            "(max-width: 720px) calc(min(84vw, 292px) * 0.45), 144px"
          }
          src={protectedImageOverlay.src}
          style={protectedImageOverlay.imageStyle}
          unoptimized={protectedImageOverlay.unoptimized}
        />
      </span>
    </div>
  ) : (
    frameElement
  );

  return (
    <figure
      aria-label={`${step} ${label} screenshot placeholder`}
      className={screenClassName}
      style={style}
    >
      {usesVisualHierarchyFramePair || !showScreenLabel ? null : (
        <span className="flow-screen-label">{label}</span>
      )}
      {usesVisualHierarchyFramePair ? (
        <div className="flow-visual-hierarchy-frame-pair">
          {composedFrameElement}
          {visualHierarchyBraceTone ? (
            <svg
              aria-hidden="true"
              className={`flow-visual-hierarchy-brace flow-visual-hierarchy-brace-${visualHierarchyBraceTone}`}
              focusable="false"
              preserveAspectRatio="xMidYMid meet"
              viewBox="0 0 70 720"
            >
              <path
                className="flow-visual-hierarchy-brace-path flow-visual-hierarchy-brace-outline"
                d={bracePath}
              />
              <path
                className="flow-visual-hierarchy-brace-path flow-visual-hierarchy-brace-line"
                d={bracePath}
              />
            </svg>
          ) : null}
          {sectionLinesElement}
          {externalAnnotationElement}
          {extraBraceStackElements}
        </div>
      ) : (
        frameElement
      )}
      {showCaption ? (
        <figcaption>{`${step} ${label} ${
          imageSrc ? "screenshot" : "placeholder"
        }.`}</figcaption>
      ) : null}
    </figure>
  );
}

function ColorSwatchScreen({
  label,
  swatch,
  tone,
}: {
  label: "Small" | "Large";
  swatch: FlowSwatch;
  tone: string;
}) {
  const aspect = label === "Small" ? "standard" : "tall";

  return (
    <figure
      aria-label={`${label} device frame showing ${swatch.hex}`}
      className={`flow-screen flow-screen-compact flow-screen-${aspect} flow-screen-swatch`}
    >
      <span className="flow-screen-label">{swatch.name}</span>
      <div
        className="flow-image-frame flow-placeholder-frame flow-swatch-frame"
        style={
          {
            "--flow-swatch-color": swatch.hex,
            "--flow-swatch-text": swatch.text,
          } as FlowSwatchStyle
        }
      >
        <span>{swatch.hex}</span>
      </div>
    </figure>
  );
}

function FontSampleScreen({
  label,
  sample,
}: {
  label: "Small" | "Large";
  sample: FlowFontSample;
}) {
  const aspect = label === "Small" ? "standard" : "tall";

  return (
    <figure
      aria-label={`${label} device frame showing ${sample.name}`}
      className={`flow-screen flow-screen-compact flow-screen-${aspect} flow-screen-swatch flow-screen-font-sample`}
    >
      <span className="flow-screen-label">{sample.name}</span>
      <div className="flow-image-frame flow-placeholder-frame flow-font-frame">
        <span className={sample.className}>{sample.text}</span>
      </div>
    </figure>
  );
}

function OriginalArtScreen({ sample }: { sample: FlowArtSample }) {
  return (
    <figure
      aria-label={`${sample.name} original art device frame`}
      className="flow-screen flow-screen-compact flow-screen-standard flow-screen-swatch flow-original-art-screen"
    >
      <span className="flow-screen-label">{sample.name}</span>
      <div className="flow-image-frame flow-placeholder-frame flow-original-art-frame">
        <Image
          alt={sample.alt}
          draggable={false}
          fill
          sizes="152px"
          src={sample.src}
        />
      </div>
    </figure>
  );
}

function OriginalArtScreens({
  overflowOnly = false,
  showAll = false,
}: {
  overflowOnly?: boolean;
  showAll?: boolean;
}) {
  const samples = overflowOnly
    ? originalArtSamples.slice(2)
    : showAll
      ? originalArtSamples
      : originalArtSamples.slice(0, 2);

  if (samples.length === 0) {
    return null;
  }

  return (
    <div className="flow-original-art-grid">
      {samples.map((sample) => (
        <OriginalArtScreen key={sample.name} sample={sample} />
      ))}
    </div>
  );
}

function OriginalPhotographyScreen({ sample }: { sample: FlowArtSample }) {
  return (
    <figure
      aria-label={`${sample.name} original photography device frame`}
      className="flow-screen flow-screen-compact flow-screen-standard flow-screen-swatch flow-original-photo-screen"
    >
      <span className="flow-screen-label">{sample.name}</span>
      <div className="flow-image-frame flow-placeholder-frame flow-original-photo-frame">
        <Image
          alt={sample.alt}
          draggable={false}
          fill
          sizes="152px"
          src={sample.src}
        />
      </div>
    </figure>
  );
}

function HeroCompositionScreen() {
  const screenClassName = [
    "flow-screen",
    "flow-screen-compact",
    "flow-screen-swatch",
    "flow-hero-composition-screen",
  ].join(" ");

  return (
    <figure
      aria-label="Alla Vostra app header hero composition"
      className={screenClassName}
    >
      <span className="flow-screen-label">Hero</span>
      <div
        className="flow-image-frame flow-hero-composition-frame"
        data-screenshot-preview-src="/images/alla-vostra/header-hero-composition-preview.png"
      >
        <Image
          alt="Alla Vostra header background"
          className="flow-hero-composition-background"
          draggable={false}
          fill
          sizes="(max-width: 720px) calc(min(84vw, 292px) + 12px), 318px"
          src="/images/alla-vostra/header-background-no-cheeseboard.png"
        />
        <Image
          alt="Alla Vostra cheeseboard header overlay"
          className="flow-hero-composition-cheeseboard"
          draggable={false}
          height={250}
          src="/images/alla-vostra/cheeseboard_products.png"
          width={405}
        />
      </div>
    </figure>
  );
}

function HeroCompositionScreens() {
  return (
    <div className="flow-hero-composition-grid">
      <HeroCompositionScreen />
    </div>
  );
}

function StickyButtonIcon({
  kind,
}: {
  kind: (typeof stickyButtonIconSamples)[number]["kind"];
}) {
  if (kind === "cart") {
    return (
      <div
        aria-hidden
        className="flow-sticky-button flow-sticky-button-cart"
      >
        <svg fill="none" viewBox="0 0 24 24">
          <path
            d="M4.25 5.25H6.5L8.35 15.1H17.2L19.45 8.3H7.15"
            stroke="#FFFFFF"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.15"
          />
          <path
            d="M9.15 18.35H17.35"
            stroke="#FFFFFF"
            strokeLinecap="round"
            strokeWidth="2.15"
          />
          <circle cx="9.85" cy="20.1" fill="#FFFFFF" r="1.05" />
          <circle cx="16.75" cy="20.1" fill="#FFFFFF" r="1.05" />
        </svg>
      </div>
    );
  }

  if (kind === "close") {
    return (
      <div
        aria-hidden
        className="flow-sticky-button flow-sticky-button-close"
      >
        <span className="flow-sticky-button-close-icon">
          <span className="flow-sticky-button-close-stroke flow-sticky-button-close-stroke-forward" />
          <span className="flow-sticky-button-close-stroke flow-sticky-button-close-stroke-back" />
        </span>
      </div>
    );
  }

  return (
    <div
      aria-hidden
      className="flow-sticky-button flow-sticky-button-tutorial"
    >
      <svg fill="none" viewBox="0 0 40 40">
        <defs>
          <linearGradient
            gradientUnits="userSpaceOnUse"
            id="flowStickyQuestionMarkGradient"
            x1="20"
            x2="20"
            y1="4"
            y2="36"
          >
            <stop offset="0" stopColor="#FFC878" />
            <stop offset="0.52" stopColor="#f7b967" />
            <stop offset="1" stopColor="#D9953F" />
          </linearGradient>
        </defs>
        <text
          fill="url(#flowStickyQuestionMarkGradient)"
          fontFamily="Alla Vostra TT Fors, Inter, sans-serif"
          fontSize="38"
          fontWeight="900"
          stroke="#111111"
          strokeWidth="0.38"
          textAnchor="middle"
          x="20"
          y="34"
        >
          ?
        </text>
      </svg>
    </div>
  );
}

function StickyButtonIconScreen({
  sample,
}: {
  sample: (typeof stickyButtonIconSamples)[number];
}) {
  return (
    <figure
      aria-label={`${sample.name} sticky button icon device frame`}
      className="flow-screen flow-screen-compact flow-screen-standard flow-screen-swatch flow-sticky-icon-screen"
    >
      <span className="flow-screen-label">{sample.name}</span>
      <div className="flow-image-frame flow-sticky-icon-frame">
        <div aria-hidden className="flow-sticky-button-shadow" />
        <StickyButtonIcon kind={sample.kind} />
      </div>
    </figure>
  );
}

function StickyButtonIconScreens() {
  return (
    <div className="flow-sticky-icon-grid">
      {stickyButtonIconSamples.map((sample) => (
        <StickyButtonIconScreen key={sample.name} sample={sample} />
      ))}
    </div>
  );
}

function getTransparentActionAssetSrc(src: string) {
  return src.replace("/ui-assets/", "/ui-assets/transparent-bgless/");
}

function ActionButtonAssetScreen({ sample }: { sample: FlowActionSample }) {
  return (
    <figure
      aria-label={`${sample.name} action button device frame`}
      className="flow-screen flow-screen-compact flow-screen-standard flow-screen-swatch flow-action-asset-screen"
    >
      <span className="flow-screen-label">{sample.name}</span>
      <div className="flow-image-frame flow-action-asset-frame">
        <Image
          alt={sample.alt}
          fill
          sizes="152px"
          src={getTransparentActionAssetSrc(sample.src)}
        />
      </div>
    </figure>
  );
}

function ActionButtonAssetScreens({
  samples,
}: {
  samples: FlowActionSample[];
}) {
  const className = [
    "flow-action-asset-grid",
    samples.length === 3 ? "flow-action-asset-grid-three" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={className}>
      {samples.map((sample) => (
        <ActionButtonAssetScreen key={sample.name} sample={sample} />
      ))}
    </div>
  );
}

function OriginalPhotographyScreens() {
  return (
    <div className="flow-original-photo-grid">
      {originalPhotographySamples.map((sample) => (
        <OriginalPhotographyScreen key={sample.name} sample={sample} />
      ))}
    </div>
  );
}

type PlaceholderStageRowGroup = {
  label: string;
  steps: readonly string[];
};

function PlaceholderStage({
  alwaysExpanded = false,
  className,
  copy,
  eyebrowLabel,
  previewVisualOnly = false,
  renderExpandedStepScreens,
  renderStepScreens,
  rowLabels = [],
  rowGroups,
  sectionLabel = "Stage",
  stage,
  style,
  steps = placeholderSteps,
  stepTitles = {},
  title,
  visibleRowLimit,
  visibleStepLimit,
}: {
  alwaysExpanded?: boolean;
  className?: string;
  copy: string;
  eyebrowLabel?: string;
  previewVisualOnly?: boolean;
  renderExpandedStepScreens?: (step: string) => ReactNode;
  renderStepScreens?: (step: string, isExpanded: boolean) => ReactNode;
  rowLabels?: string[];
  rowGroups?: readonly PlaceholderStageRowGroup[];
  sectionLabel?: "Category" | "Stage";
  stage: string;
  style?: CSSProperties;
  steps?: string[];
  stepTitles?: Record<string, string>;
  title: string;
  visibleRowLimit?: number;
  visibleStepLimit?: number;
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const isNarrowFlowLayout = useIsNarrowFlowLayout();
  const placeholderScreenshotsId = useId();
  const groupedVisibleRowCount = rowGroups
    ? Math.min(visibleRowLimit ?? rowGroups.length, rowGroups.length)
    : 0;
  const visibleRowGroups = rowGroups?.slice(0, groupedVisibleRowCount) ?? [];
  const extraRowGroups = rowGroups?.slice(groupedVisibleRowCount) ?? [];
  const defaultVisibleStepCount =
    visibleStepLimit ?? (isNarrowFlowLayout ? 1 : 2);
  const visibleSteps = rowGroups
    ? visibleRowGroups.flatMap((rowGroup) => [...rowGroup.steps])
    : steps.slice(0, defaultVisibleStepCount);
  const extraSteps = rowGroups
    ? extraRowGroups.flatMap((rowGroup) => [...rowGroup.steps])
    : steps.slice(defaultVisibleStepCount);
  const [firstExtraStep, ...remainingExtraSteps] = extraSteps;
  const showsExtraSteps = alwaysExpanded || isExpanded;
  const shouldShowFallbackCaptions = title === "Visual Hierarchy";
  const expandedVisibleStepScreens: Array<{ screens: ReactNode; step: string }> =
    !rowGroups && renderExpandedStepScreens
      ? visibleSteps.reduce<Array<{ screens: ReactNode; step: string }>>(
        (items, step) => {
          const screens = renderExpandedStepScreens(step);

          if (screens) {
            items.push({ screens, step });
          }

          return items;
        },
        [],
      )
      : [];

  const getStepSlug = (step: string) => step.toLowerCase().replace(/\s+/g, "-");
  const renderStepStack = (step: string, expandedScreens: boolean) => (
    <div
      className={`flow-screen-stack flow-screen-stack-${getStepSlug(step)}`}
      key={step}
    >
      <h4>{stepTitles[step] ?? step}</h4>
      <div className="flow-screen-stack-captures">
        {renderStepScreens?.(step, expandedScreens) ?? (
          <>
            <PlaceholderScreen
              label="Small"
              showCaption={shouldShowFallbackCaptions}
              step={step}
            />
            <PlaceholderScreen
              label="Large"
              showCaption={shouldShowFallbackCaptions}
              step={step}
            />
          </>
        )}
      </div>
    </div>
  );
  const renderRowGroupGrid = (
    rowGroup: PlaceholderStageRowGroup,
    rowIndex: number,
    expandedScreens: boolean,
    keyPrefix: string,
  ) => (
    <div
      className={`flow-capture-grid flow-capture-grid-row-group flow-capture-grid-row-group-${
        rowIndex + 1
      }`}
      key={`${keyPrefix}-${rowGroup.label}`}
    >
      <span
        className={`flow-visual-hierarchy-row-label flow-visual-hierarchy-row-label-${
          rowIndex + 1
        }`}
      >
        {rowGroup.label}
      </span>
      {rowGroup.steps.map((step) => renderStepStack(step, expandedScreens))}
    </div>
  );
  const hasHorizontalReveal = extraSteps.length > 0 && !alwaysExpanded;
  const renderVisibleContent = () =>
    rowGroups ? (
      visibleRowGroups.map((rowGroup, index) =>
        renderRowGroupGrid(rowGroup, index, false, "visible"),
      )
    ) : (
      <div className="flow-capture-grid">
        {rowLabels.map((label, index) => (
          <span
            className={`flow-visual-hierarchy-row-label flow-visual-hierarchy-row-label-${
              index + 1
            }`}
            key={label}
          >
            {label}
          </span>
        ))}
        {visibleSteps.map((step) => renderStepStack(step, false))}
      </div>
    );
  const renderExtraContent = (expandedScreens: boolean) =>
    rowGroups ? (
      extraRowGroups.map((rowGroup, index) =>
        renderRowGroupGrid(
          rowGroup,
          groupedVisibleRowCount + index,
          expandedScreens,
          "extra",
        ),
      )
    ) : (
      <div className="flow-capture-grid">
        {firstExtraStep
          ? renderStepStack(firstExtraStep, expandedScreens)
          : null}
        {expandedVisibleStepScreens.map(({ screens, step }) => (
          <div
            className={`flow-screen-stack flow-screen-stack-expanded-${getStepSlug(
              step,
            )}`}
            key={`expanded-${step}`}
          >
            <h4>{stepTitles[step] ?? step}</h4>
            <div className="flow-screen-stack-captures">{screens}</div>
          </div>
        ))}
        {remainingExtraSteps.map((step) =>
          renderStepStack(step, expandedScreens),
        )}
      </div>
    );

  return (
    <div
      className={[
        "flow-capture-group",
        hasHorizontalReveal && "flow-capture-group-horizontal-reveal",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      data-screenshot-preview-visual-only={previewVisualOnly || undefined}
      style={style}
    >
      <div className="flow-group-header">
        <span>
          {eyebrowLabel ?? `${sectionLabel} ${stage}`}
        </span>
        <h3>{title}</h3>
        <p>{copy}</p>
      </div>

      {hasHorizontalReveal ? (
        <div className="flow-browse-toggle-row flow-browse-toggle-row-side">
          <button
            aria-controls={placeholderScreenshotsId}
            aria-expanded={isExpanded}
            className="button button-secondary flow-browse-toggle"
            onClick={() => setIsExpanded((current) => !current)}
            type="button"
          >
            {isExpanded ? (
              <ChevronUp aria-hidden size={18} />
            ) : (
              <ChevronDown aria-hidden size={18} />
            )}
            {isExpanded ? "Show Less" : "Show More"}
          </button>
        </div>
      ) : null}

      {hasHorizontalReveal ? (
        <div className="flow-horizontal-reveal-viewport">
          <div
            className={`flow-horizontal-reveal-track${isExpanded ? " is-open" : ""}`}
          >
            <div className="flow-horizontal-reveal-panel">
              {renderVisibleContent()}
            </div>
            <div
              aria-hidden={!isExpanded}
              className="flow-horizontal-reveal-panel flow-horizontal-reveal-panel-extra"
              id={placeholderScreenshotsId}
            >
              {renderExtraContent(true)}
            </div>
          </div>
        </div>
      ) : (
        <div className="flow-capture-body">
          {renderVisibleContent()}
          {extraSteps.length > 0 ? (
            <div
              className="flow-browse-extra is-open"
              id={placeholderScreenshotsId}
            >
              {renderExtraContent(showsExtraSteps)}
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}

export default function ProductFlowSwitcher({
  launchScreen,
  screenshotGroups,
  tutorialStacks,
}: {
  launchScreen: FlowScreen;
  screenshotGroups: ScreenshotGroup[];
  tutorialStacks: FlowScreenStack[];
}) {
  const [activeView, setActiveView] = useState<FlowView>("ux");
  const [activeSubsectionIndex, setActiveSubsectionIndex] = useState(0);
  const [productFlowScrollRequestId, setProductFlowScrollRequestId] =
    useState(0);
  const pendingProductFlowScrollRef = useRef(false);
  const productFlowNavRef = useRef<HTMLElement>(null);
  const productFlowNavWrapRef = useRef<HTMLDivElement>(null);
  const productFlowViewStartRef = useRef<HTMLDivElement>(null);
  const productFlowScrollTargetRef = useRef<"controls" | "view">("view");
  const [isProductFlowNavPinned, setIsProductFlowNavPinned] = useState(false);
  const [productFlowNavStyle, setProductFlowNavStyle] =
    useState<ProductFlowNavStyle>({
      "--product-flow-nav-fixed-left": "0px",
      "--product-flow-nav-fixed-width": "100%",
      "--product-flow-nav-measured-height": "var(--product-flow-nav-height)",
    });
  const isUiBlueprint = activeView === "ui";
  const productFlowSubsectionTitles = isUiBlueprint
    ? ["UI Foundations", ...uiBlueprintSections.map((section) => section.title)]
    : [
        "UX Product Flow",
        "Tutorial",
        ...screenshotGroups.map((group) => group.title),
      ];

  const switchProductFlowView = (nextView: FlowView) => {
    pendingProductFlowScrollRef.current = true;
    productFlowScrollTargetRef.current = "controls";
    setActiveView(nextView);
    setActiveSubsectionIndex(0);
    setProductFlowScrollRequestId((currentId) => currentId + 1);
  };

  const selectProductFlowSubsection = (nextIndex: number) => {
    pendingProductFlowScrollRef.current = true;
    productFlowScrollTargetRef.current = "controls";
    setActiveSubsectionIndex(nextIndex);
    setProductFlowScrollRequestId((currentId) => currentId + 1);
  };

  useEffect(() => {
    const syncViewFromHash = () => {
      const hashView: FlowView | null =
        window.location.hash === "#ui-foundations"
          ? "ui"
          : window.location.hash === "#ux-product-flow"
            ? "ux"
            : null;

      if (!hashView) {
        return;
      }

      switchProductFlowView(hashView);
    };

    syncViewFromHash();
    window.addEventListener("hashchange", syncViewFromHash);

    return () => {
      window.removeEventListener("hashchange", syncViewFromHash);
    };
  }, []);

  useEffect(() => {
    const nav = productFlowNavRef.current;
    const navWrap = productFlowNavWrapRef.current;
    const productFlowSection = navWrap?.closest<HTMLElement>("#product-flow");

    if (!nav || !navWrap || !productFlowSection) {
      return undefined;
    }

    let frameId = 0;

    const setPinnedFromAnchor = () => {
      const navWrapRect = navWrap.getBoundingClientRect();
      const anchorTop = navWrapRect.top + window.scrollY;
      const sectionBottom =
        productFlowSection.getBoundingClientRect().bottom + window.scrollY;
      const navTop = Number.parseFloat(window.getComputedStyle(nav).top) || 0;
      const pinnedNavBottom = window.scrollY + navTop + nav.offsetHeight;
      const shouldPin =
        window.scrollY >= anchorTop && pinnedNavBottom < sectionBottom;

      setIsProductFlowNavPinned((isPinned) =>
        isPinned === shouldPin ? isPinned : shouldPin,
      );
    };

    const measureNav = () => {
      frameId = 0;

      const navWrapRect = navWrap.getBoundingClientRect();
      const nextStyle: ProductFlowNavStyle = {
        "--product-flow-nav-fixed-left": `${navWrapRect.left}px`,
        "--product-flow-nav-fixed-width": `${navWrapRect.width}px`,
        "--product-flow-nav-measured-height": `${nav.offsetHeight}px`,
      };

      setProductFlowNavStyle((currentStyle) =>
        currentStyle["--product-flow-nav-fixed-left"] ===
          nextStyle["--product-flow-nav-fixed-left"] &&
        currentStyle["--product-flow-nav-fixed-width"] ===
          nextStyle["--product-flow-nav-fixed-width"] &&
        currentStyle["--product-flow-nav-measured-height"] ===
          nextStyle["--product-flow-nav-measured-height"]
          ? currentStyle
          : nextStyle,
      );
      setPinnedFromAnchor();
    };

    const requestMeasure = () => {
      if (frameId) {
        return;
      }

      frameId = window.requestAnimationFrame(measureNav);
    };

    measureNav();

    window.addEventListener("scroll", setPinnedFromAnchor, { passive: true });
    window.addEventListener("resize", requestMeasure);

    const resizeObserver = new ResizeObserver(requestMeasure);
    resizeObserver.observe(nav);
    resizeObserver.observe(navWrap);

    return () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }

      resizeObserver.disconnect();
      window.removeEventListener("scroll", setPinnedFromAnchor);
      window.removeEventListener("resize", requestMeasure);
    };
  }, []);

  useEffect(() => {
    if (!pendingProductFlowScrollRef.current) {
      return undefined;
    }

    let frameId = 0;
    let timeoutId = 0;

    const scrollToProductFlowViewStart = (behavior: ScrollBehavior) => {
      const viewStart =
        productFlowScrollTargetRef.current === "controls"
          ? productFlowNavWrapRef.current
          : productFlowViewStartRef.current;

      if (!viewStart) {
        return;
      }

      const nav = productFlowNavRef.current;
      const navHeight = nav?.offsetHeight ?? 0;
      const navTop = nav
        ? Number.parseFloat(window.getComputedStyle(nav).top) || 0
        : 0;
      const landingNavBottom =
        document
          .querySelector<HTMLElement>(".landing-nav-frame")
          ?.getBoundingClientRect().bottom ?? 0;
      const scrollClearance =
        productFlowScrollTargetRef.current === "controls"
          ? landingNavBottom
          : Math.max(navTop + navHeight, landingNavBottom);
      const targetTop =
        viewStart.getBoundingClientRect().top +
        window.scrollY -
        scrollClearance -
        18;

      window.scrollTo({
        behavior,
        top: Math.max(0, targetTop),
      });
      pendingProductFlowScrollRef.current = false;
    };

    frameId = window.requestAnimationFrame(() => {
      frameId = window.requestAnimationFrame(() => {
        const prefersReducedMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        const scrollBehavior: ScrollBehavior = prefersReducedMotion
          ? "instant"
          : "smooth";

        scrollToProductFlowViewStart(scrollBehavior);
        timeoutId = window.setTimeout(() => {
          scrollToProductFlowViewStart(scrollBehavior);
        }, 220);
      });
    });

    return () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }

      if (timeoutId) {
        window.clearTimeout(timeoutId);
      }
    };
  }, [activeView, productFlowScrollRequestId]);

  return (
    <>
      <div
        className={`product-flow-nav-wrap ${
          isProductFlowNavPinned ? "product-flow-nav-pinned" : ""
        }`}
        ref={productFlowNavWrapRef}
        style={productFlowNavStyle}
      >
        <nav
          aria-label="Alla Vostra product flow navigation"
          className="product-flow-nav"
          ref={productFlowNavRef}
        >
          <svg
            aria-hidden="true"
            className="product-flow-nav-text-filter-defs"
          >
            <defs>
              <filter
                colorInterpolationFilters="sRGB"
                height="140%"
                id="product-flow-inactive-text-outline"
                width="140%"
                x="-20%"
                y="-20%"
              >
                <feComponentTransfer in="SourceAlpha" result="solid-alpha">
                  <feFuncA intercept="0" slope="1000" type="linear" />
                </feComponentTransfer>
                <feMorphology
                  in="solid-alpha"
                  operator="dilate"
                  radius="1"
                  result="expanded-alpha"
                />
                <feComposite
                  in="expanded-alpha"
                  in2="solid-alpha"
                  operator="out"
                  result="outline-alpha"
                />
                <feFlood
                  floodColor="#c6ffd9"
                  floodOpacity="0.5"
                  result="outline-color"
                />
                <feComposite
                  in="outline-color"
                  in2="outline-alpha"
                  operator="in"
                />
              </filter>
            </defs>
          </svg>
          <button
            aria-pressed={isUiBlueprint}
            className={`button ${
              isUiBlueprint ? "button-primary" : "button-secondary"
            }`}
            onClick={() => switchProductFlowView("ui")}
            type="button"
          >
            <span className="product-flow-nav-label">UI Foundations</span>
          </button>
          <button
            aria-pressed={!isUiBlueprint}
            className={`button ${
              isUiBlueprint ? "button-secondary" : "button-primary"
            }`}
            onClick={() => switchProductFlowView("ux")}
            type="button"
          >
            <span className="product-flow-nav-label">UX Product Flow</span>
          </button>
        </nav>
      </div>

      <nav
        aria-label={`${isUiBlueprint ? "UI Foundations" : "UX Product Flow"} subsections`}
        className="product-flow-subsection-nav"
      >
        <ol>
          {productFlowSubsectionTitles.map((title, index) => (
            <li key={title}>
              <button
                aria-label={`Show ${title}`}
                aria-pressed={activeSubsectionIndex === index}
                className="product-flow-subsection-button"
                onClick={() => selectProductFlowSubsection(index)}
                type="button"
              >
                {String(index + 1).padStart(2, "0")}
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <div
        className={
          activeSubsectionIndex === 0
            ? "product-flow-view-heading"
            : undefined
        }
        ref={productFlowViewStartRef}
      >
        {activeSubsectionIndex === 0 ? (
          <SectionHeading
            kicker={isUiBlueprint ? "UI Foundations" : "UX Product Flow"}
            title={isUiBlueprint ? "UI Foundations" : "UX Product Flow"}
          />
        ) : null}
      </div>

      {activeSubsectionIndex === 0 ? (
        <div
          className="flow-layout flow-layout-single"
          id={isUiBlueprint ? "ui-foundations" : "ux-product-flow"}
        >
          {isUiBlueprint ? (
            <figure
              className={`flow-primary-visual flow-screen flow-screen-main flow-screen-${launchScreen.aspect}`}
            >
              <div className="flow-image-frame">
                <Image
                  alt={launchScreen.title}
                  draggable={false}
                  fill
                  priority
                  sizes="(max-width: 720px) 72vw, 444px"
                  src={launchScreen.src}
                />
              </div>
              <figcaption>{launchScreen.caption}</figcaption>
            </figure>
          ) : (
            <ProductFlowDiagramTable />
          )}
        </div>
      ) : null}

      {isUiBlueprint && activeSubsectionIndex > 0 ? (
        <div className="flow-capture-groups">
          {uiBlueprintSections
            .filter((_, index) => index === activeSubsectionIndex - 1)
            .map((section) => (
            <PlaceholderStage
              alwaysExpanded={
                section.title === "Colors & Theming" ||
                section.title === "Navigations"
              }
              className={
                section.title === "Visual Hierarchy"
                  ? "flow-capture-group-full-row flow-capture-group-visual-hierarchy"
                  : undefined
              }
              copy={section.copy}
              eyebrowLabel="UI FOUNDATIONS"
              key={section.stage}
              previewVisualOnly={section.title !== "Visual Hierarchy"}
              style={
                section.title === "Visual Hierarchy"
                  ? { gridTemplateColumns: "1fr" }
                  : undefined
              }
              renderStepScreens={
                section.title === "Colors & Theming"
                  ? (step) => {
                      const group = colorsAndThemingSwatchGroups[step];

                      return group ? (
                        <>
                          <ColorSwatchScreen
                            label="Small"
                            swatch={group.swatches[0]}
                            tone={group.tone}
                          />
                          <ColorSwatchScreen
                            label="Large"
                            swatch={group.swatches[1]}
                            tone={group.tone}
                          />
                        </>
                      ) : undefined;
                    }
                  : section.title === "Typography & Spacing"
                    ? (step) =>
                        step === "Step 1" ? (
                          <>
                            <FontSampleScreen
                              label="Small"
                              sample={typographyFontSamples[0]}
                            />
                            <FontSampleScreen
                              label="Large"
                              sample={typographyFontSamples[1]}
                            />
                          </>
                        ) : undefined
                    : section.title === "Icons & Imagery"
                      ? (step, isExpanded) =>
                          step === "Step 1" ? (
                            <HeroCompositionScreens />
                          ) : step === "Step 2" ? (
                            <OriginalPhotographyScreens />
                          ) : step === "Step 3" ? (
                            <OriginalArtScreens showAll={isExpanded} />
                          ) : step === "Step 4" ? (
                            <StickyButtonIconScreens />
                          ) : undefined
                    : section.title === "Navigations"
                      ? (step) => {
                          const samples = navigationActionSamplesByStep[step];

                          return samples ? (
                            <ActionButtonAssetScreens samples={samples} />
                          ) : undefined;
                        }
                    : section.title === "Controls & Inputs"
                      ? (step) => {
                          const samples = controlsAndInputsSamplesByStep[step];

                          return samples ? (
                            <ActionButtonAssetScreens samples={samples} />
                          ) : undefined;
                        }
                    : section.title === "Visual Hierarchy"
                      ? (step) => {
                          const isStartupScreenStep = step === "Step 1";
                          const isClippedFocalStep = step === "Step 1b";
                          const isPhotoOnlyFocalStep = step === "Step 1c";
                          const isCheeseboardOnlyFocalStep = step === "Step 1d";
                          const isPreScrollingFadeStep =
                            isClippedFocalStep ||
                            isPhotoOnlyFocalStep ||
                            isCheeseboardOnlyFocalStep;
                          const preScrollingFadeBackground =
                            isClippedFocalStep
                              ? visualHierarchySecondaryCreamFadeBackground
                              : isPhotoOnlyFocalStep
                                ? visualHierarchyTertiaryCreamFadeBackground
                                : isCheeseboardOnlyFocalStep
                                  ? visualHierarchyQuaternaryCreamFadeBackground
                                  : visualHierarchyCreamFadeBackground;
                          const preScrollingImageFadeMask =
                            isClippedFocalStep
                              ? visualHierarchySecondaryImageFadeMask
                              : isPhotoOnlyFocalStep
                                ? visualHierarchyTertiaryImageFadeMask
                                : isCheeseboardOnlyFocalStep
                                  ? visualHierarchyQuaternaryImageFadeMask
                                  : visualHierarchyImageFadeMask;
                          const isStepFourHomeScreenStep = step === "Step 4";
                          const isStepFiveMosaicStep = step === "Step 5";
                          const usesFadingComposition =
                            isPreScrollingFadeStep ||
                            isStepFourHomeScreenStep ||
                            isStepFiveMosaicStep;
                          const isShoppingOverlayStep = step === "Step 6";
                          const isShoppingOverlayIsolatedStep =
                            step === "Step 6b";
                          const isShoppingOverlayOnlyStep =
                            step === "Step 6c";
                          const isShoppingOverlaySmallColumnStep =
                            isShoppingOverlayIsolatedStep ||
                            isShoppingOverlayOnlyStep;
                          const isShoppingOverlayVariantStep =
                            isShoppingOverlayStep ||
                            isShoppingOverlaySmallColumnStep;
                          const usesStepFourHomeScreenTreatment =
                            isStepFourHomeScreenStep || isStepFiveMosaicStep;
                          const isHomeScreenStep =
                            step === "Step 3" ||
                            usesStepFourHomeScreenTreatment;
                          const isViewingAreaStep =
                            isStartupScreenStep ||
                            step === "Step 3" ||
                            isShoppingOverlayStep;
                          const isFocalPointStep = step === "Step 2";
                          const isBracedStep =
                            isViewingAreaStep || isFocalPointStep;
                          const shouldHideVisualHierarchyCaption =
                            isStartupScreenStep ||
                            isClippedFocalStep ||
                            isPhotoOnlyFocalStep ||
                            isCheeseboardOnlyFocalStep ||
                            isStepFourHomeScreenStep ||
                            isStepFiveMosaicStep ||
                            isShoppingOverlaySmallColumnStep;

                          return (
                            <PlaceholderScreen
                              bracePath={
                                isFocalPointStep
                                  ? visualHierarchyCompressedBracePath
                                  : undefined
                              }
                              braceTipTop={
                                isFocalPointStep
                                  ? visualHierarchyCompressedBraceTipTop
                                  : undefined
                              }
                              extraBraceStacks={
                                isFocalPointStep
                                  ? undefined
                                  : isStepFourHomeScreenStep ||
                                    isShoppingOverlayIsolatedStep
                                    ? visualHierarchyStepFourBraceStacks
                                  : isStepFiveMosaicStep ||
                                      isShoppingOverlayOnlyStep
                                    ? visualHierarchyStepFiveBraceStacks
                                  : isPreScrollingFadeStep
                                    ? visualHierarchyPreScrollingFocalBraceStacks[
                                        step
                                      ]
                                  : undefined
                              }
                              sectionLineCallouts={
                                isStepFiveMosaicStep
                                  ? visualHierarchyStepFiveLineCallouts
                                  : isStepFourHomeScreenStep
                                    ? visualHierarchyStepFourLineCallouts
                                  : isClippedFocalStep
                                    ? visualHierarchySecondaryLineCallouts
                                  : isPhotoOnlyFocalStep
                                    ? visualHierarchyTertiaryLineCallouts
                                  : isCheeseboardOnlyFocalStep
                                    ? visualHierarchyQuaternaryLineCallouts
                                  : isShoppingOverlayIsolatedStep
                                    ? visualHierarchyShoppingOverlaySecondaryLineCallouts
                                  : isShoppingOverlayOnlyStep
                                    ? visualHierarchyShoppingOverlayTertiaryLineCallouts
                                  : isShoppingOverlayStep
                                    ? visualHierarchyShoppingOverlayLineCallouts
                                  : isHomeScreenStep
                                  ? visualHierarchyStepThreeLineCallouts
                                  : isStartupScreenStep
                                    ? visualHierarchyViewingAreaLineCallouts
                                    : undefined
                              }
                              className="flow-visual-hierarchy-frame"
                              imageAlt={
                                isHomeScreenStep
                                  ? "Alla Vostra home screen"
                                  : isShoppingOverlayVariantStep
                                  ? isShoppingOverlayOnlyStep
                                    ? "Alla Vostra Piccola products overlay with surrounding buttons removed"
                                    : isShoppingOverlayIsolatedStep
                                      ? "Alla Vostra Piccola products overlay with dimmed screen areas removed"
                                      : "Alla Vostra Piccola products overlay"
                                  : isCheeseboardOnlyFocalStep
                                  ? "Alla Vostra cheeseboard product image"
                                  : isStartupScreenStep ||
                                      isClippedFocalStep ||
                                      isPhotoOnlyFocalStep ||
                                      isFocalPointStep
                                  ? "Alla Vostra startup screen"
                                  : undefined
                              }
                              imageSrc={
                                isHomeScreenStep
                                  ? isStepFourHomeScreenStep
                                    ? "/images/alla-vostra-home-primary-crop-no-device-frame.png"
                                    : isStepFiveMosaicStep
                                      ? "/images/alla-vostra/taste111_mos9_bright_soft_mockup_tile_blend_both_mockup.png"
                                      : "/images/alla-vostra-home-framed-no-island.png"
                                  : isStartupScreenStep
                                    ? "/images/alla-vostra-hero-startup-framed-no-island.png"
                                  : isClippedFocalStep
                                    ? "/images/alla-vostra-hero-startup-focal-clipped-no-frame.png"
                                  : isPhotoOnlyFocalStep
                                    ? "/images/alla-vostra-hero-startup-focal-photo-only-no-frame.png"
                                  : isCheeseboardOnlyFocalStep
                                    ? "/images/alla-vostra/cheeseboard_products_clean.png"
                                  : isShoppingOverlayVariantStep
                                    ? isShoppingOverlayOnlyStep
                                      ? "/images/products_overlay_piccola_overlay_only_large.png"
                                      : isShoppingOverlayIsolatedStep
                                        ? "/images/products_overlay_piccola_isolated_large.png"
                                        : "/images/products_overlay_piccola_framed_no_island.png"
                                  : isFocalPointStep
                                    ? "/images/alla-vostra-hero-startup-framed-lower-muted-no-island.png"
                                    : undefined
                              }
                              imageStyle={
                                isCheeseboardOnlyFocalStep
                                  ? {
                                      objectPosition: "center center",
                                      transform: "scale(0.61)",
                                      transformOrigin: "top center",
                                    }
                                  : undefined
                              }
                              protectedImageOverlay={
                                isClippedFocalStep
                                  ? {
                                      alt: "",
                                      src: "/images/alla-vostra/cheeseboard_products_clean.png",
                                      style: {
                                        aspectRatio: "405 / 250",
                                        left: "28.26%",
                                        top: "78.25%",
                                        width: "44.84%",
                                      },
                                      unoptimized: true,
                                    }
                                  : isPhotoOnlyFocalStep
                                    ? {
                                        alt: "",
                                        src: "/images/alla-vostra/cheeseboard_products_clean.png",
                                        style: {
                                          aspectRatio: "405 / 250",
                                          left: "29.02%",
                                          top: "66.6%",
                                          width: "43.99%",
                                        },
                                        unoptimized: true,
                                      }
                                    : undefined
                              }
                              imageUnoptimized={
                                isCheeseboardOnlyFocalStep ||
                                usesStepFourHomeScreenTreatment ||
                                isShoppingOverlayStep ||
                                isShoppingOverlaySmallColumnStep
                              }
                              frameStyle={
                                isClippedFocalStep ||
                                isPhotoOnlyFocalStep ||
                                isCheeseboardOnlyFocalStep ||
                                isShoppingOverlaySmallColumnStep
                                  ? {
                                      aspectRatio: isShoppingOverlaySmallColumnStep
                                        ? isShoppingOverlayOnlyStep
                                          ? "1440 / 2241"
                                          : "1440 / 2862"
                                        : isPhotoOnlyFocalStep ||
                                        isCheeseboardOnlyFocalStep
                                        ? isCheeseboardOnlyFocalStep
                                          ? "408 / 393"
                                          : "1182 / 961"
                                        : "1182 / 1508",
                                      background: isPreScrollingFadeStep
                                        ? preScrollingFadeBackground
                                        : "transparent",
                                      border: 0,
                                      borderRadius: 0,
                                      boxShadow: "none",
                                      maskImage: isPreScrollingFadeStep
                                        ? preScrollingImageFadeMask
                                        : undefined,
                                      WebkitMaskImage: isPreScrollingFadeStep
                                        ? preScrollingImageFadeMask
                                        : undefined,
                                      marginInline:
                                        isShoppingOverlaySmallColumnStep
                                          ? "auto"
                                          : undefined,
                                      marginLeft: isCheeseboardOnlyFocalStep
                                        ? "calc(var(--flow-visual-hierarchy-brace-width) + var(--flow-visual-hierarchy-brace-gap) - 45px)"
                                        : undefined,
                                      maxWidth:
                                        isShoppingOverlaySmallColumnStep
                                          ? "100%"
                                          : undefined,
                                      width: isCheeseboardOnlyFocalStep
                                        ? "408px"
                                        : isShoppingOverlaySmallColumnStep
                                          ? "344px"
                                          : undefined,
                                    }
                                  : isBracedStep || isHomeScreenStep
                                  ? {
                                      aspectRatio: isStepFiveMosaicStep
                                        ? "853 / 1280"
                                        : usesStepFourHomeScreenTreatment
                                          ? isStepFourHomeScreenStep
                                            ? "1182 / 2559"
                                            : "1440 / 2713"
                                          : "1290 / 2661",
                                      background: isStepFourHomeScreenStep
                                        ? visualHierarchyStepFourCreamFadeBackground
                                        : isStepFiveMosaicStep
                                          ? visualHierarchyCreamFadeBackground
                                          : "transparent",
                                      border: 0,
                                      borderRadius: 0,
                                      boxShadow: "none",
                                      maskImage: isStepFourHomeScreenStep
                                        ? visualHierarchyStepFourImageFadeMask
                                        : isStepFiveMosaicStep
                                          ? visualHierarchyImageFadeMask
                                          : undefined,
                                      WebkitMaskImage: isStepFourHomeScreenStep
                                        ? visualHierarchyStepFourImageFadeMask
                                        : isStepFiveMosaicStep
                                          ? visualHierarchyImageFadeMask
                                          : undefined,
                                    }
                                  : undefined
                              }
                              label={
                                isBracedStep ||
                                isClippedFocalStep ||
                                isPhotoOnlyFocalStep ||
                                isCheeseboardOnlyFocalStep ||
                                isHomeScreenStep ||
                                isShoppingOverlayVariantStep
                                  ? "Large"
                                  : "Small"
                              }
                              overlayLines={
                                isViewingAreaStep
                                  ? ["Viewing Area"]
                                  : isFocalPointStep
                                    ? ["Focal Point"]
                                    : undefined
                              }
                              overlayStyle={
                                isBracedStep ||
                                usesStepFourHomeScreenTreatment ||
                                isShoppingOverlaySmallColumnStep ||
                                isPreScrollingFadeStep
                                  ? visualHierarchyFocalPointAnnotationStyle
                                  : undefined
                              }
                              step={step}
                              showCaption={!shouldHideVisualHierarchyCaption}
                              showScreenLabel={!isShoppingOverlayVariantStep}
                              showVisualHierarchySectionLines={
                                isClippedFocalStep ||
                                isPhotoOnlyFocalStep ||
                                isCheeseboardOnlyFocalStep ||
                                isShoppingOverlayIsolatedStep ||
                                isShoppingOverlayOnlyStep ||
                                isHomeScreenStep
                              }
                              style={{
                                width:
                                  isShoppingOverlaySmallColumnStep
                                    ? "min(100%, 432px)"
                                    : isBracedStep ||
                                        isClippedFocalStep ||
                                        isPhotoOnlyFocalStep ||
                                        isCheeseboardOnlyFocalStep ||
                                        isHomeScreenStep
                                      ? "min(100%, 444px)"
                                      : "min(100%, 228px)",
                              }}
                              useComposedScreenshotPreview={
                                usesFadingComposition
                              }
                              useVisualHierarchyFramePair={
                                isClippedFocalStep ||
                                isPhotoOnlyFocalStep ||
                                isCheeseboardOnlyFocalStep ||
                                isHomeScreenStep ||
                                isShoppingOverlaySmallColumnStep
                              }
                              visualHierarchyBraceTone={
                                isBracedStep ? "light" : undefined
                              }
                            />
                          );
                        }
                      : undefined
              }
              renderExpandedStepScreens={
                section.title === "Icons & Imagery"
                  ? (step) =>
                      step === "Step 3" ? (
                        <OriginalArtScreens overflowOnly />
                      ) : undefined
                      : undefined
              }
              rowGroups={
                section.title === "Visual Hierarchy"
                  ? visualHierarchyRowGroups
                  : undefined
              }
              sectionLabel="Category"
              stage={section.stage}
              steps={
                section.title === "Colors & Theming"
                  ? Object.keys(colorsAndThemingSwatchGroups)
                  : section.title === "Typography & Spacing"
                    ? typographyAndSpacingSteps
                    : section.title === "Icons & Imagery"
                      ? iconographyAndImagerySteps
                    : section.title === "Visual Hierarchy"
                      ? visualHierarchySteps
                    : section.title === "Navigations"
                      ? navigationActionSteps
                    : section.title === "Controls & Inputs"
                      ? controlsAndInputsSteps
                  : undefined
              }
              stepTitles={
                section.title === "Colors & Theming"
                  ? colorsAndThemingStepTitles
                  : section.title === "Typography & Spacing"
                    ? typographyAndSpacingStepTitles
                    : section.title === "Icons & Imagery"
                      ? iconographyAndImageryStepTitles
                    : section.title === "Visual Hierarchy"
                      ? visualHierarchyStepTitles
                    : section.title === "Navigations"
                      ? navigationActionStepTitles
                    : section.title === "Controls & Inputs"
                      ? controlsAndInputsStepTitles
                    : undefined
              }
              title={section.title}
              visibleRowLimit={
                section.title === "Visual Hierarchy" ? 1 : undefined
              }
            />
          ))}
        </div>
      ) : !isUiBlueprint && activeSubsectionIndex > 0 ? (
        <div className="flow-capture-groups">
          {activeSubsectionIndex === 1 ? (
            <div className="flow-capture-group">
              <div className="flow-group-header">
                <span>UX Product Flow</span>
                <h3>Tutorial</h3>
                <p>A guided walkthrough introduces the core experience before ordering begins.</p>
              </div>

              <ExpandableFlowStacks
                collapsedLabel="Show More"
                expandedLabel="Show Less"
                initialStackCount={2}
                narrowInitialStackCount={1}
                showCaptions={false}
                stacks={tutorialStacks}
              />
            </div>
          ) : null}

          {screenshotGroups
            .filter((_, index) => index === activeSubsectionIndex - 2)
            .map((group) => (
              <div className="flow-capture-group" key={group.title}>
                <div className="flow-group-header">
                  <span>UX Product Flow</span>
                  <h3>{group.title}</h3>
                  <p>{group.copy}</p>
                </div>

                <ExpandableFlowStacks
                  collapsedLabel="Show More"
                  expandedLabel="Show Less"
                  initialStackCount={2}
                  narrowInitialStackCount={1}
                  showCaptions={false}
                  stacks={group.stacks}
                />
              </div>
            ))}
        </div>
      ) : null}
    </>
  );
}
