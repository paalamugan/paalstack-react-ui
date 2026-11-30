# Icons inventory

31 icon namespaces, 50389 icons, all of them re-exports of react-icons sets.
Generated from `packages/icons/src` by `pnpm skills:references`; do not hand-edit.

## How to import

```tsx
// in a consumer project
import { LuSearch, LuPlus } from '@paalstack/react-icons/lu';

// inside this monorepo
import { LuSearch } from '@/icons/lu';

// the package root re-exports every set (large; prefer a namespace subpath)
import { LuSearch } from '@paalstack/react-icons';
```

Each namespace is a subpath export of the package:
`./ci`, `./fa`, `./fa6`, `./io`, `./io5`, `./md`, `./ti`, `./go`, `./fi`, `./lu`, `./gi`, `./wi`, `./di`, `./ai`, `./bs`, `./ri`, `./fc`, `./gr`, `./hi`, `./hi2`, `./si`, `./sl`, `./im`, `./bi`, `./cg`, `./vsc`, `./tb`, `./tfi`, `./rx`, `./pi`, `./lia`.

## Namespaces

| namespace | react-icons set | icons | examples |
|---|---|---:|---|
| `ai` | `ai` | 831 | AiFillZhihuSquare, AiOutlineMinusCircle, AiTwotoneAccountBook |
| `bi` | `bi` | 1634 | BiZoomOut, BiSolidYinYang, BiLogo500Px |
| `bs` | `bs` | 2754 | BsFillXSquareFill, BsMinecartLoaded, Bs0CircleFill |
| `cg` | `cg` | 704 | CgZoomOut, CgInpicture, CgAbstract |
| `ci` | `ci` | 288 | CiZoomOut, CiLogin, CiAirportSign1 |
| `di` | `di` | 192 | DiZend, DiJavascript, DiAndroid |
| `fa` | `fa` | 1611 | FaZhihu, FaPlaceOfWorship, FaRegAddressBook |
| `fa6` | `fa6` | 2058 | FaZhihu, FaNetworkWired, FaRegAddressBook |
| `fc` | `fc` | 329 | FcWorkflow, FcInfo, FcAbout |
| `fi` | `fi` | 287 | FiZoomOut, FiLink, FiActivity |
| `gi` | `gi` | 4040 | GiZipper, GiJetPack, Gi3dGlasses |
| `go` | `go` | 264 | GoZoomOut, GoKebabHorizontal, GoAlert |
| `gr` | `gr` | 637 | GrZoom, GrKeyboard, GrAccessibility |
| `hi` | `hi` | 460 | HiZoomOut, HiOutlineZoomOut, HiOutlineAcademicCap |
| `hi2` | `hi2` | 972 | HiXMark, HiOutlineDocumentDuplicate, HiMiniAcademicCap |
| `im` | `im` | 491 | ImIcoMoon, ImConfused, ImHome |
| `io` | `io` | 696 | IoMdWoman, IoLogoMarkdown, IoIosAddCircleOutline |
| `io5` | `io5` | 1332 | IoWoman, IoInvertMode, IoAccessibilityOutline |
| `lia` | `lia` | 1544 | LiaZhihu, LiaIndustrySolid, Lia500Px |
| `lu` | `lu` | 1541 | LuZoomOut, LuImages, LuAArrowDown |
| `md` | `md` | 4341 | MdToggleOn, MdWifiCalling2, MdOutline123 |
| `pi` | `pi` | 9072 | PiYoutubeLogoThin, PiYoutubeLogoLight, PiAcornBold |
| `ri` | `ri` | 3058 | RiWindyLine, RiEthFill, RiArrowDownBoxFill |
| `rx` | `rx` | 332 | RxZoomOut, RxHeart, RxAccessibility |
| `si` | `si` | 3364 | SiZyte, SiLogmein, Si1001Tracklists |
| `sl` | `sl` | 189 | SlWrench, SlLockOpen, SlActionRedo |
| `tb` | `tb` | 5963 | TbZoomFilled, TbLocationExclamation, TbAB2 |
| `tfi` | `tfi` | 352 | TfiZoomOut, TfiLayoutMediaOverlayAlt2, TfiItalic |
| `ti` | `ti` | 336 | TiZoom, TiMediaEjectOutline, TiAdjustBrightness |
| `vsc` | `vsc` | 498 | VscZoomOut, VscLayoutActivitybarRight, VscAccount |
| `wi` | `wi` | 219 | WiWindy, WiMoonWaxingCrescent5, WiAlien |

## Pitfalls

- **Names differ from `lucide-react`.** This is `react-icons/lu`, not the lucide-react
  package: `LuHome` does not exist, `LuHouse` does. Read the set before naming an icon.
- **An icon that does not exist fails at type-check, not at runtime**, so a wrong name is
  caught by `tsc` — but only if the story or component is actually in the compiled graph.
- **The root import pulls every set into the bundle.** Always import the namespace subpath
  (`@paalstack/react-icons/lu`) in application code.
- **Tree-shaking depends on named imports.** Destructuring an icons object at runtime keeps
  the whole set; import the icons by name.
