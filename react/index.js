// react/cx.ts
var cx = (...parts) => parts.filter(Boolean).join(" ");

// icons.js
var ICONS = {
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
  swap: '<path d="M17 3l4 4-4 4M21 7H8M7 21l-4-4 4-4M3 17h13"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  share: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.6M8.2 13.2l7.6 4.6"/>',
  bookmark: '<path d="M6 4h12v17l-6-4-6 4z"/>',
  "bookmark-filled": '<path d="M6 4h12v17l-6-4-6 4z" fill="currentColor"/>',
  upload: '<path d="M12 16V4m0 0l-5 5m5-5l5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/>',
  shirt: '<path d="M8 3l-5 3 2 5 3-1v11h8V10l3 1 2-5-5-3c-.5 1.7-2 3-4 3S8.5 4.7 8 3z"/>',
  chevron: '<path d="M6 9l6 6 6-6"/>',
  grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
  arrow: '<path d="M5 12h14m-5-5l5 5-5 5"/>',
  palette: '<path d="M12 3a9 9 0 0 0 0 18c1.1 0 1.8-.9 1.8-1.8 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.4-4-8-9-8z"/><circle cx="7.5" cy="11" r="1.3" fill="#fff" stroke="none"/><circle cx="10.5" cy="7" r="1.3" fill="#fff" stroke="none"/><circle cx="15" cy="7.5" r="1.3" fill="#fff" stroke="none"/>',
  wand: '<path d="M4 20L15 9m-2-2l4 4M18 3v3m-1.5-1.5h3M20 9v2m-1-1h2M9 3v2M8 4h2"/>',
  sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
  zap: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5" stroke="#fff"/>',
  gem: '<path d="M6 4h12l3 5-9 11L3 9z"/>',
  home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="8.5" cy="9.5" r="1.8"/><path d="M21 16l-5-5-9 9"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  download: '<path d="M12 4v12m0 0l-5-5m5 5l5-5M4 20h16"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  logout: '<path d="M9 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h3M16 17l5-5-5-5M21 12H9"/>',
  alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5v.01"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M4 7l8 6 8-6"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M15 8l2 2"/>',
  external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  apps: '<circle cx="6" cy="6" r="2"/><circle cx="12" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="6" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="18" cy="12" r="2"/><circle cx="6" cy="18" r="2"/><circle cx="12" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
  hanger: '<path d="M9.8 5.6a2.2 2.2 0 1 1 3.3 1.9c-.6.4-1.1 1-1.1 1.7v.8m0 0L3 15.4c-1 .7-.5 2.3.7 2.3h16.6c1.2 0 1.7-1.6.7-2.3L12 10z"/>',
  terminal: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M7 9.5l3 2.5-3 2.5M12.5 15H17"/>',
  play: '<path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10.3-6.5a.8.8 0 0 0 0-1.4L9.2 4.8A.8.8 0 0 0 8 5.5z"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
  expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  shrink: '<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>',
  code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4.5l-3 15"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.3c2.1.7 3.5 2.6 3.5 5.7"/>'
};

// assets/logo.webp
var logo_default = "data:image/webp;base64,UklGRjw4AABXRUJQVlA4WAoAAAAQAAAA/wAA/wAAQUxQSDYZAAABsIf9nyHZVVX37B7bjG3bdo4ZHMe2T2zf3BPbtp0cxLaTY2tPd+n3PF3sqprOf/dGhCzatoI2OqK9UqIjSfCB8Oj8ojpaMPp/AwtO0lpaLLVaikP+4zGuapKa5V+R4oDgalZJkW6V/U667o7b/3vV0Tt3RgilOBy4mtWGF368FPRl5pND2gYTlaxShLZ9OAMQJC+WLMsJAPx2TheEaiHaJqpZbfaIAJ4RypWFMUbzHGD6WR2Lw4QVuCLVJvcTYDllXF+YXEgG8Nfp7UILXIVq/XvyQjHGuI3iSDnAr0c2DytwtQVcqA1uawKeK79zQBXfjJMi3Fp1avXbchCKcglcWUghvj40DSZwxamVrl4MnCjKSegnkGLaIIxwiAQVp3peOg9ERjkvCS9OQAnAh/2kXf6voi6aDSBVaUyHee8gaZ3+W6hO5xQqZ9zjwggBeHkHKf4NVPvT/1KU76UQ4mlFVL1qffyvAERR/gUH/vSOUlT2aQvVcsL33lIw5iQYiMe3LS7Ad4IKUY3jvisU4dwTzC0BBf7Y5hUsFNs5GfGpVIwFhbOcQX7PRlJUrUIHT9aVT9xFdufaFSrUgnL/twEIlXZU+IUxlnNYcv2qaqW8IqvWB71fKLW8iYEinuYCFly7egiBcV2m2PqZQuWMxwRjNANYeHVf/wnqUm31GFNVPBgOAzDn0t5SVFuT2gMUaM59qCDFsRSzL+gmRWWpzR/OgQVLUapCbhH/nNlZikpSa9ysNSjGhUONDOCPU9pLUTlqtZuWKk1qES5O4pfj21aKwIVa+YpFACR8CetroTnAj0e1lKI6mtSuWei1as3cixhW3ko1N859O6GFFFXRpFa2as18fcAU/CUgAF8d3ohQWv+q67mzSqfw93HyC1cSfHZYg0xQ16rz6f+ox4kFvwaJIj4eVKi0flWH0/+WxxF+TGevPz2dhWli8uC0EPWp2p7wq6KUJfhNhZnjvH5PCQGYNhSjJK0/1erYn5XSVggPwe9Pr1HqQinAO3uhQtSXajnuewBCDUqUz9OIg/qY4qWd66iJulDNj/xeS+EHpuDB9rDg24QhFOD5HeujaQpLNepLmUIIERIeGMcmanh8izoQhaqN+lotbb0Tf42EUKAPbhS5GZIUewOmquWNVyJcyzTQrrhjfYTSmGOHfqSlCENdCA5NN/WMNqRo/TcBqCxvvActpm7EjBGRhhTtO185jjtVsbAM4LwoQ4r2yXhWqGiI+ZtIcjgpwpCgtZpAEOoPP3ZWvJGUsh2iCxi3efXnqbMAKPNIPS8Uvmmd4NjGzPbeIk06j/iijOCVssQYpb2LzcZ+KwWvupVT8VMrhKMbJYGxNLpbjCkSEBo5jMUQtVekp5Ki2WHKYYLB4sWSBzlciGoIxStGfS1F1AQRlkwg8DRK4q56jlFPF+UOiwJB4B2EY294GfuV5XQRPWAJ9gphgcK7eu+zmA8zRgoWBhYhog7Aaa1Ww1bxrRTREC6/lZj40UuxNLGdbtyPagnM63URyuJMbGvzYdfcML4nQqktQatjCkFYnVoZQpRAJols3eRLAIA5V63sIo77CYCycMVGuHtMsZbj7bhIcJ/pkOV5DrDg6pVsooZQ62N+AchpvSFESd6KixRdCyv0ji8LruztINoe9xuAOpDuXwmMGr4UhHNdzL1UEbbe9af8BBCo20k10nkWMM7LijZH/RwqQcC1ZJLI6DJbIoQwiSv6Ohym3Rl/ABBWEbwbGV3nFBjtK5oBzLu8j4Md0uG4n+VhqoEIN+oVc24Scy/t6SDaqR0xqmAn3mjDOaSYfYWLHdL1onlSxP3auk3iJuZf6SL6XiEFZbEdTyqfvB0lrmLepT0dSuC+l84FyOIRwrrU68scbQZFzLqsr4Pofd6fABmNZK0yOFPF3Ev6OBymy7kzlQQxrfW808W2w1wSzLncRfS8Yo5MEJGq6+iZNhxOlxfigm4OotdFyojb+lsFiY5O04GWbRuTCaZfKK3xxEnQyqf9n1Au60zWuCyBa9YEE2fIBPW1cgJvRka7PyR+xPzrVnMQ3a9Y4Lc+IoTQVXXQ4R+g/no9LLzMao3XEFr56vmKJebniYLQESGXgviiHW6gpeyQS1xqZCtfv1gKr4ig0PiYYYWV6WFFlVr5ysVhEsvAnNWvngtcTVAWbQnNOxGiNBF5gSmHWaCeziL63tKkiXJrLLwb44YxI85muBKhDRO9qhdCqU2sf/sK1etS7Ksg8dU7Z6pwG269iZkuBMyaqAjL6Ta6L1OFa1IRDy+jJDK7W8K5A85PzQ3DRC91SbDpgxyoKlxURNyJ0sjqXS74uIkyAkWCbg5iu+cACCmIdxU5nIpq0W0sv/HWl1qe7p/T2ttEgtDOiogZzrdGSXTRnIdALYF/PbGjUagmyX5TrC5JRFQw8XUjjvFA1h0vhphuh/x5dje7SId8aqyOiMgWCsegFMUGC9mFiBKAf86wJkCo8XjlMUWc67etMI6LjgWB+8FlAH+cqpzO4pBr4lwQhEW3cip2RQmKjOnAwj4tVA/zy9Ht5HHNYpXbmgoRGYzBiUqnw8jaXezR/mGMSHFUM7tYb1ITEBZTLAE4LsJOt21/D4CDkaaKz4akhbCYIRu/AILG8yqAvw+IsMspxpOBhO0eZvEqOQQjbBNjFgONJsXSm3vE2OM2RbcLF2cqAcV7+yCUWMRmv0QRKMDiG9dCkQ46OQxicaPEVPHmvuZhorgB9f4SSHAloOnm1WIdd4dRzwU8pseIhAC8sIP5A5Kinj8BDa3Y/etHPO4yRTdBHtfwMALi2Y2MkSlafwFnARUH9shWUY86TXCvuZzyuASF5Schk3nUgPqFOzhlwB/bOvZx1ykaLisJLLYhgk/2MId7A0VRCvDMNtqo87jDRMWNYGQCfl3bEBK86pIQFRBWqLf20sbcRx8uBMhoZAPKMvipmyGk6EqgIdTkfvXicQCnqN+vwGPrTpLD241Jov/oMV8w7+rzQxKDi+56kJ2ujM+3Vg63oprhuu4C4lMRgE9HSr879eVKdu1Jy4HmkYXRes7V8L5AvZrYPx8hVR1OHfB4ZL1LKZ/ZGWN1Vzbvcn/qtxPaSCOzLj3M7foBQB6RMDUR4wS9CsRX5XL6We0QasD16lszkeNvMxbLCBoqvm+OtF10LeR+Uvx1Zn1PUiPH2xw7HWRPdBZFYLATSjVOAOJDzTnfMEFNPYvuly8BRkIihGn3GlTTOBxIebXgip5VMEERLsS6jwqgYfvT6LvweYo0DisHpwCLr1+5zpWlN8mOzwe7BQkzTCxbHSUqo4DwUmrRDYrv5SpxNrrne4EGGghLIHAgSrUddzgVsPw/q1SL93E1Dw75JkSnMmEjh+NRTdtxplD5XetUj+915TvQ4vgZACToyjO4UiVFh7hEyw+mAPrQJlXleT5FqMdVi4GTIL83bB5EqcpIO6pLMfKQ4lKswiYXWe02AZR6GkrtNEaZwGSMXFEdqj25mT7rQIWJ7V8odwsqC4XfWiGsQR0alV7YxYfC0i1I3dxtasWSYodb0P6TAXLmqVOpAwt7axxqgXKA13fz0KyS1BLt/U9xHZSzpiM61EbG/OBFCLevJd0YJQqHG2EM4M2DSjvU1P5Zzbr06dFKKQajL2PRGgcff86ZY7d38fstR2CfOhMEKZvMtXvS/ihVGA/EqN4qUmAfas2Tn/1u9uL5P7994x4xC/XTP/ytZaAsv1+/ppvoec1yYMQ7PIcJqKYwVhBDk9rUQVJ5MHw2uUuZv1WAXKaMrKEkjdfK3OMdZbLULMulDXx5D5tQc2n9hwQQ6psMJiokaFvFilXU4NSDwght+0AGIssJpZTkGQGYuj8qRKS3lucA8pyaulXOPKWdm9jxXXdbXK6um9tQqr65LwEhhfpiZFr6G4TlBe/1AgOuZ4Xet+HFnWRDdIS1zHu4pa+g0qHsl2NbIZQ6fD6HfurbFifwAkrU22eX5wDgy8OaeVBFuoPeBqBSWXp3EICXdo1MyB7T1y1V+4ra/f9/N6657euhfBIbj5sFQJhPPtE+vcWRthq2m1S4tKod8BIAyZ0c+uYU4OltpKUWj2p29GwQuVM/Q1KILwbKL7pDAXylV1ucwu+tEdbbHpEX1eqwaZpiLndxKdiDG0dSQ08wqo0o8zVSv+g7yzfZnjVr3E7MtrgQ5VreFvdFicG9jwfV5pjvrcohAYNMqaXjCG42/aaWLESUL/orjmJroy1e3jPrpijxlxGdzvgZICdMa/R0FxzmX9YngHDIu5eVayxbbDCAuzeUl+hgi0/TziHKQmFflPpS3c/509d8bspQSLXTd0C15v0MiJfG1ZxCdueaDgKjdMJvqigLgfGo5keteukMgIz47PL8z6ltQwnpQODCRfoQCT+dCBZNdDDEUoQ6nD23fAGsuQn0oVa/aSFAppkZ/jp7/jhKzk4SQrU5/W8QGfPZr1TArCuUL7p9UppbcqC0NPeitLyBveFti0BklHl2zMcIwBejPQvFZklHfufZdQJjXJkY7ZzO8hKtYrMXAUjZDhivoaS8gb0ChDSyAsxQkwN8MlB2dfQ7ceAUdZBgCJ/PfxyjzBxvvY4Bf0BeqkGKwBcJwqXUHs9z4GqnD/+oxviH5aZxdvicPKsU7SEeKilF3RdDsSWBcsG933GSJiMe/m7niPpp2e0NAGo2M/zkiN0Yf3lnKbyode7IgAR8pkhzgCmDE6spWkPN7jEHfdiKgWUro8RZ9XtTNbKCdnrnXGnA8zAzRXGZXS5fBjz3/OY6GeOT7V2hEoQeMAaXW8dmKHFT6eDJWgruGddJjB/bVN6ES60tjv7T1rEmoHjZaoomuPlUeyjrJzhFqMUhH6kGtomgnwhCIbt1jRK3IIzRgV8DrKCxTIIBT25pHWizwXLGzFgMr2FWcILSQ75Ryz9/eLKOru6KUuf1EsWmi2kakLvXQyg1hnNsP4wHyeEkm+GFEer/sWbyRwRXmov+GOBYxCXpPUBIbNOALL+ug+khOU5a/yqo/RSMqTfs6y1gXLvFOi6PMS/48g0x0UmmaFIkrzJnTs7hhz1Rajr4xU7Wh0IOT6LE0qj2kFK5KgGLbl6GFI1w9hMVfLiZMA0CSvHm1DkrKXyELblwEaxwz93w3Z0YJdlGKLEmav2zIOoaWQJC4RA9YNTwhdsZ5JHgr8LwMq078bK1XRa8q9uL2EaKjgUS6xQAbPHaODEM39GacJh1oWJ50ffEZKe+6SMXAkvYA6WWn42fiWg9ZhJ4CmnU0GkFzAnGxJaGnEjQNoyyyOeogoctJGizmC+UkY20kKLhjijV431N5RO6ArJYca7n1NAYyKN1lMhzuAjVNA4Awky7xjtIbmx5wuid4Lng5dnv5igxc1HMKD6wNA4C4lB11rgM1cyjPGPMbHOnFwoDzbspujliBIPf2iCs0s/0NMbOA6bbU9/5EOG+3S/HaFQzcxvk0V2kkVldjHA3zI6yErTKIqB1x62QR3qJCjMNDHCHwrcNCGubbtLLSdwrJzDKtjMJ8oh+V4pBBY7R8h9noPa5sXgOXOgZssOBw+1kdYOr7cx4ti4ymGd3i8xwW2LB88CZ0TZug4xFzAwzzrYzgb1RqnMwaJ6ZAgdhCMKFMbbo2wuiCKL0ZqB7NM/hEpPh2fAOZIY1jlxw2ti4I4qNEMKV2V2NSZi51mWueX7VgA0vXmehyKJGFNE27lQIfYklmNvNjM3wNr1Y7Gmseey1HFbQsKsovTncZcNihcO87kbcCxQC7yQpNmTEjj9rjxiDZoNXbguJvA7hbTPQhjWcihpMOdHxvFlS+EUYcsEHo+x2VxbBW1wm2pBksIJrBCXkANNQugShnhfPA5Ezzx8A7s8v3ViHlwVbvTDLCGVlAm8ailDN/Mj6hsXAcxYn42JJIoTnzUCgBoPLDmOUw+Xyz8kw9+j/TwacRMmYumKWtd5hwRKK8w1JDEJ5eLnhvUQd4OcrDzwSyY7wtTFjaT52aaoH+GREkd4sNn0YgOTRMd7F7gq6en1Z+UfkhXhX+iVKjGLnFwAojWkVFCZYd2KGGxlUAtUa08Uru5pFgtCur9nGtTAWG3dBzusd45ITgGd3NAj1AfaAKWp/O9vbFJDxUSC8Mb+7Ss0bWt/h7YxP7lOMksGf6OP9TY22Ee3EzYIenlEPw0Dcs75ZINR4xK8AOXNF+OYI68u8YbnQEJvBQHnpYO4osuKeDW2i/Sl/ARDdBa5F1wMuV+ox2rShZV7tYIjlAppuWFX+1jTWu8uVc2QCexLhHZcD5WHi/NkdOgf7wSYW3biaUchhrufMAUpsiACMtSaJm1mddQ4s16DOnPuNLpjY1Sb63i0gt6whGGPj7vogdYQxD505p59XiJrxMLt8CjkLzOgI4D7ponOQjuXZY+nktBB/n9TalCCpoVYPFiEkBEY57LCImWNqd3TAnteMOXdn/fH49oYKmcyzW11DuHqnb4Twy9xuFpi9lGUeDqO6LT6iEaHEYIs/AXlQxoXc6K1bQTb9DO0OzNqN2EO9mhKAz0cWkXpo8w3QkIx3gTHm9wh+D2TD4SarXbEX8cb6eqihbXLGAkZPsHGP9qTHP6HaXRxa3Rjz16l70RBTuA3yeLg3YriZgQpBH6kRAD0keN0VvCKZ09VpE64fG1+2gXawBD2vV+Pi2eGx0s3Y78RayAaR76cqNTwGSCDJHZLcrXYIizaJtqmh/spzh/C9JkegVN30XSRYmA13aXcv8G54hGFQFBDxtraL0ftAlf0ghH7u6Hkzx8CQKGCwsIf+Pb4P8li4DfJ4sSXJFYKHXdXdGrocsmCMDbOReRYiIcw2sBPQGCAwROfsgAxFqfVl3mAhSdAqS4AWa3gORTWVUyEPlITBLjauEZ6iLZsA9S6MGr4CEgWjdc4KBixdxdbvdkTM0VxBe39vsX2/GQvEWJ3zIAsDE5+mZj9dGPVayGnESX5qYWBXYRt6EgMsULPrqXLf2vAaLVS8YviM49o0yGPYGRcYzviMjtjqImHVRZzwSA1vAqcrb7J20DgYH3qTwziUOsyr4DohJmOBUQbeGMcUJ/gFyGLigjDROTwuR9/aw5HUxZ8HYxGQwfEoMU/g8Qfkxopn6OjzQ2wYgVeUv0rLIeyoOhvw0ybuK0ZtKXkIJZbL22oxZMEZo9KAzvUPJwC3Ncox/k4hPVRxIhsTLAe4t9H0JmvG51zVdUoESRr8R3MK8M8o5LgqTbqtTpGeA5mnLn6e1G/jlau0hXXe16agDscR+s5EzxRq/mVdUYLL+RO/sgkoCX0Qrn7CBcw4qwPC2OXqGo79Q53DJBgTDHhNQjksv07+0Til/U5s/AQAoUFX/a9Gb7quu+tVJgh1PPUfxa9LsCRmfAXGQNy3ruaDqLTY/S0pwkIp0PvWlx7SS1xct0vmAM9YqCQO+FDw4g6+fNGlKULDPgcgLByUALy0tf4elxB9Ji0H4b+5R2GUwe7wBKMAH+zvzxehkl8No78DyFkYeKE+3E9/j0uKdW7xPI+NUp5ZON9LNCMAUwZhz54Ylb8r9a+yvZ7L3Np+Ohxr/2sED2Ktm5aVctTKnBlrPFDplRfq+8NxqeK2TMlw1WJguWc4AZh1Wht/V5kojlpZITwhdMZp6HZnSfXXya0LFcrv3H0cKPEJFbDk6l5+rzLR/BMyUv4xLxfCAYPdUWqiiiu6aiqQ2PZZAEo9wSkDMmkteWsL4ND3RZerc+9Txzn1Vu+gAhbfuLp9mg7/ebLLG863IPN9VnOR/txmQZz8KXbgbkq/Wht6lFOnIXu7G3c0s8jtawR3vakU1iOcb0FmO4sV6s09Qzl7Vf+1B31iEcyAcGGczpmQK6ujofHUpjE4n1Xet1bH/SMTlNkoc6BJ/7NJ0KtrPPwbKfwwQedsDSf19q6urndDuaC8ZCFw4gyTfWKObEQ4DX51LaU/2ZwZQgnGW3Exs97vH4nrZVNPtzXuJNZbkPHWNvskf7fa8v6Ej/hdF2Va+I1JzjFizIcv+8nLiM7z9hbP2V5kKtyvUv7wpFiuruP5c2ylnCgXfa5xh+vqt+NaFCpKv/N7vWfIEs0QoByySYZbWyyi5+ULAQgrAzHtnC8scAowt6jrozTWeQfwUX+C+knXa5fwxCZ6ipjEKjcuBUF8kKJRYIQTAUtuUHwtRzzrRsfzFmn/eR6ldvnqTsYZYaIq5db8b5NqipbsNJmg1Zqo4XtAGGQ3KX/sSuQzb6x2BwGghDCALwZrU75G+R3f4H6QokSnYcN4Aa3vFaUATzl/B+IrgB+ZDwDw8SEN2pSvsYqdXywEK9lpHCddvgSWFwtzcv8ec5Z0331Ivy3l+MjYL2/vdwEoc36ZGlCPpzgAgJh8YN384eGmy0txHczqduAHqtvyEoNGikvf9JRbJ52yRVhDA+MAh6mlSdzK8MbiQ78rhCWB2u7ukGdpRf5PhEKU8y2O/sUieMGR5k5DSa1YEowqkyAe4E+ZDkCt7S5R5gmunPfOONjsnBmKUGpkaqehf0Nsf7rXtSt0Y5yI6W1KZlHok1VXgvVvWwoiJyTnMBalMZcKVZZg7bsoAMAypR9DZe3EbohtdPZ995+9VrFWD/Vm76GYqTxRS1PtrzmLNcn/4F8QVlA4IOAeAABQgACdASoAAQABPjEYikOiIaESSR1UIAMEszdpwBwKl8OjJpgd+79dpubvP4p/u1/ifmQrj9q/uX53/dD/KfMzwlkFew3xR+o/tX7pf6j2oPbl+rf+t7gP6Hf17+s/5H/c/1////+Xw8f2X0AfyX+k/6b+/fv//zPph/3H7Ae5v/A/aB8gH9k/wvrC/5D/2e4t/Tf8z/5/cD/lX9J9Wj/Xf8T/R/v19Df7Uf9r/Xfv/9Av8s/pv/I/av/7f7r6APQA/f/3Of4B+8HaYfij3B/xz6Nn250WNshgEev/t891yATzQoA/OP5vxKeIB49f6b8N/Mp+w/539mfgA/jv9M/7/sq/2P/w/zHm4+svYC/ln9Y/8Hruew390PYx/YT/ysSHCAA7ApXfiQIl02V4W6QZtP/Fdr0tyaZkmR4cqjmlc/KlCkZw5+7jzp7IcIApF0NDitpqageYHLSQXdeFVQmunQUALKPO9lZHNEpyR0UP0WoQ6ad8tetG/biPHNayyD5CvCFgxFolxNfqEy9zV8n9Vyl4V2b113vJ5i1lt3RxMCpQp4VB/7VfL8FtATEN8gqY5i4OWpw1QRntdhqwAwQslv66jEdKC9SHafXjib3jHAY7G6Hfc7NDxzBG7/2DMqOs8NFX42aMEjFByk/mjczOCJsrXpEHzmWM5L3Zr4L/gdNx5iOcprhzTZHrdUIdWwoHxQo8j6YNFMzKMWi8h4LMj1PTvHKKP5yzecb7LN1ubCUnCYGp6exgC9b10Frg1ju3FOmX/ehpAiwyJ/DQtfKEQRrFzicq5BxHLigWVE0OhmbZ0b37ne75KBrucgMFFwlrG7tB2AsmgKsqZFKAdWy6ER647sfmFmgfJLK1zbZYBeXtzrrGE993pt+MT2X3HO1dE2gXf4+T+ndS7urDb8FOXfNNqtrY7xJny4arixc84HNn3edpcAbVdFe1xVkK+CE1WtPskPNbq4/LztVu4V6QsFmJ8lOP79vLz+lnOCxXs+WKgqBanmYRXswrCKi52ab8J7vXu/poD1Glw3qvRI3ESsyu6SDSg4WT1ZHs8YShu7Is+of/sZLV/38ASrCWB2nR5UJ6LTAmdY/q4L84+KnI269Wu1DrPoiE2jVQk2kJVXtuZminmAtNsK4a0vrf3Ra43lxlns3MmwEpeM2nVT/Z1D3Txr4vNgEeqI2Ec01hlFQ39QgEYWfZDn+ttEcpreVYYWMmfhzzSZJJ2ZLrpAcbguaYku1zwoNnFDN3Q2Cv3Bir//2Mli/KnqATDl0psq/jvRwp5OISfeVG5Q918/fGS+dmZofTiTOD5n4er6ef+PCi/nr3iZPFKAPzPSSdD/U4xMyHblDf+yHtuhPO26BTpP492is4qDbz1QAA/veQ4ANX5WaUiILvmQkIshidyfESTv4LtPwU16CDlV+NkZ/JeiD/mm8TOSeBNZsdqfefZwRV1oLAs7EeEqH/kvcm9APzBYTsIoxhNYlnheU/d/MO8kK+wZTeB9j1v1f03EljaHGqhqU51YA7L+4vJCh/ZJBlQAAAUyvQ+X2kAwHnlthtgNCSYYYW+BpL/AbtrcDsHYE84azhlEDuwNsefzqd4dUyvWuFx2Pj8DBvQPo1pq6uFXVFtJEJGjoT3f5hgDKRKF/mUm5BqxRTYiyamGZpWz36HW+cyrWOucpBASWx/zGu7fXpJHj0AfKqfJZ/yvX7TGSr5sbh5RxLqlA45W5Yni6h63QUU38X9jpA7FiFExoaW8DuPNs8Vb9jPePcK7W8omeCTyaY5OtEfDFUR2QtwboeVlnCxEdND8d/Ua0zzoOyiX53H1ht09xsIw07vzJjLbdst5vh5038XV/aOHvOmnQiwrYZxOSb8h58ySVFFx3Mh6Ob7xT723gHkzZbTjX5dpGYT4lRXtA/VgaRvhNQmszPxgcvXk+fMfH1+c3XjaKX4ACmAzbMo9vqSlxG1cSsoFGKWfwQMuTdMAF127GJwgcExcLhN/dbMgJAfnBRtIYbexPeZXtinFzwS/JzrF9yw1SZHBv+FcxVOIBrPuAzTdG1/PJfAi5OpBtrdV6F4ikiKwtOhwPwuFk1BNWSwa5E7nKp8c50+/S/VQcT5o7Pi4kyg4BRm6LdS6z5/TWBJNYG6wIB6oDehylYqhFfipshU+izy9xLJpmTgDx/H8zDzM+Wd+LWtXldooRRcYKEjB+yQSXd2+zba0jU0WbJMsBXeDQb5lo9R514IwYCd6FurVSz5pZNy0XXtejzeZfaUhnWL8/IC69vL3O83NNz/UEMLGeXLI9IsomLL76z7PCvmyEv5Lwwyjq2/ZqU3vaKC1eFVG3NkodnZPXuTIdZYlmQFku+JA1lDCcpK0G7erh+0E7znmbvUM8SeATgxMeBGf2rZqeiOvyW9PZyY4VNWdM0BFAvI7nrJRCJiRFVDl92wkWbUFlx8Ln7f4B6Wk+wMmJ+yleDbPHPi04xZOBGBHi/jYalGxL1cF6tQD+1NITvpgwQYVt2TzOf+bVOpD0Q7nSnfl0KVN83+irUogKS3D+ZenrZQgYgudcWt9h2Mcoyr5CMW4+3mzGBIUsHYPSiX4HdPYMzH/n6OJKoO8EMf2Idh2YDyQHNouEhZ1SZtCkwqJfke6qj5kdFmjpFVEMJ52UEuBUHzLRl5ZiD3EBFqh2Cv5rFiFXray/I5jUVtno65EcT3DOi0uyNdxrilDNnXlz/IwvvXW3QpdQxqmq7NhVFYAzf3Yo5Z+tnNrWbOZ0BpREt9yDN/IpWmtHdOMKBFLuuiWABlcmaH6BbIv/bB8kyRSRHDXU7D9REBpkp1gp6X2puTUC24gcoBzi2AwWmUE99ppmL7ZvFx0pv0rr0vb281lfr/ZQVqZKak2o1QIUS+BsFBkDCkml6RJCb6oellbxHvYM1+IOqoxdov/V75tu2NDiZ/asnQJn8M/eG9b9KQNfvTniVMJ9tgmza6G4S4GgKRQ/EwIxYVOZ6UJVbKG6QCVu+oP6crelFIGMOAPrliitg2sMhn+ra+ahS7yyZAaTw+8fIrPx4Qk0/jPLzJe25CZR2KQ1MiD+onPmXHn0LL92CewXUTEJ1LtJWaGIVfsBhNB1KJS5Am8kl+bz/E+qH7kA8VVyUKdtvjuNum5J5M5dI9l0jVmYorcHNeMGyMvF9hElcU9KUDEJwKtITCL/4iDQOhrJ4CgzQ2aVe9CYjExUTIWnQGoiLJXKNmUvBFLCrWH8+mWlCy/UKkbWy+/5OGjF1TCcjLJslETVTot9auYCJeG4xz9XG86dHH8nyTCQflU5BWTEZZT/tRSNWm4kNM6YmVQMBXZoxvU4h9JHjkdeetM9EyLmuBA4hYBh9xXudP/txRgdmqWzcwcSBiT8yQLAr9K8XXU6RrteH3HZGfEFQ7mRt8QVAAOc/VCfnz4upG4UXwshzKaNzmcCuKBzVA7c3hW3YFLD+oOl1AkACl+KeDD7BCoUyqKfLCUZtmKvWuL8FLw97tBkh5b8upJIDv6xLC0apm6SyUEpD8+LeVslxTND3pJ32cdU5vN84Og0f2tWDBvzDBJTqABVHNbZ3nhsEXjFeAyvLJPvg5IP1HIZTB2GOtCn7BLvYYGa+BnjVYMUYDmEmUdZ7Uj/9ZjeBNV7Lz91aMHYLHvoU1GIf4A6DVWlphFYk0L+UtVsM7KZe9MTcKqcuOVgfCDWBP0mNBMESKTrnIg8QmOCc9uyhv7h3piBnhYKCJKq+cWtIsdH3+sz9ovTfLeQylghYKRX26lxqclzFU6FgoLcGXOitPSgKwnM43PU79tCARXHZODozNLNoQCrdFnP3a6nUPC3PCZYk8ItC4cp2ZPZ0Flco9kr3gB1S3QVCBh95YVdyzQzPDoHF1BddDhgXWQfICy/FcEaeVIPY8awYO1tsXifRTsWdW33vmfmav9tzxPUxiFvH0yxhYe00n07lR4C0CE1A1VOhPIAAAORQ84Q9RCXtuzIegt+w41Pncn4YCFIMPLpqOj/isXy0HmD/f5pNBpJ4uUsoXYnAhMrKHs1DqW6XpAzLd74Bxi9DXM4EVWj1vXR3B+tnT0xgeCsxMu9ADj3L3nzOqg57siPtJz2hEkD/SenzLGZblx9sVivCAyQwDMycOW+EqCpQ+IeHVeLjZ+plT2EfO/TQVsBvElpVJ47cOSaRxCOxcmia5jMDbDyqNZaLCoLsUgQk2dVM+RlkTOyqVieLGZ+213KW9wP+QK5shW3wFNiZWmNC6akVgnkLDQM9ojXXFy1x9UFOQoE8P+3vCDEZiye3JznqdIsnotCX20dMwDqYQ1niuMUetlnr844XIWCdVAQYN6JeLw+3noDyueBWDGy2TkRcE3zNI43OuL99wtJEwod0n6dITgKhDQJ/tpZBdZtOeaaxZgJi5MUco/3YQAHEmeXramjJoVE2vcSpyIQ/LVBIuNyUBy/fcFyX7rE/gj+yq/wY7U5yNsqx2FkqtTd7QtxPvPKZf4EcNGc4i/rPTzw1x2rNB05HPR5AZnagR3UkLClKLtjxoH9gF1D10e/cU+2iAPb0aOrHJPmQ7IDLHtpF7Gjf08+Ryz01pdbtMFcCPjYaQz4Z7nhu+imoriaA+F6QAGmHbJVdPNLfJpBFwLFazW7INPuCxB18OQ4vtKCKWppvt53WX15wIWyFiZ8s86QYloZMnimPS65Y0bWN/UAx1gVnRVKLM/uxErXH5td0NMwfHxfITnb1JswTJTGDRd2nh5w6thg9WVHyJzoJKm0pYgmZak1fLH4nhKkGnL+mfdirXVaj/oL4pIXkuDVEaFpjvcrBWX0JF9OrADOEkJ53w24xFbrDfP4J0dZtJk4KCn5COg8UqCc64ZlqOVaAc+a6MGkwtoMpATIXlPhqjz2aiqmUwKSoCryYUzply84HhJo5szYj3tsNTQi+7WwoeuWLSKA8iqrA4oYOeFZZT5JxIUK38gUaIwBYgDMfIwG0wfQzzsBBM2ACcFR5s/8Uff7szDtRTb4BwscKM+zcOwAASv/oBwZ110zGBuJZOI5kcshYmc/8MhceitB0Om13o7doeGIP4SvXS0CgPMcZyV6Sn71f1f2WDLbLPqv8e9dHrssYXJ1/CqyydeWNH+gdpWfY3J+/KglSX0dexbR4JCLLZWb0gs0pAGsaGgiX6CBgGpwlGbV2u83hE7oy4QHJgGfxASO1SrtRPVRLlB/oNjfND5P9YM8Kp6KFWaQ2i9xTE4Yvrixpj1puypErK3KdAcm68ftjuvjorYZGLJ995+MhJgXGwirhzWMI18jASf04G4c3Qi0dkT1EvIRMEbxqjtaUWsALpUUsQcUMlp9wHshDWHPjrIx+Sb7i8tnivnbRtIlWj/8OVB3kCgPlYxd9etv53wAfIjWSN3rU6/qMKSv47pd698Hp543/HRblRFLXw9c8tpF+vuyFL7zk5u7BvxL9O+IE7roLRw+gd/a1KvgHu+BoolqBOQg1XA2va1UtAJMlmklAE+ORTIHAN9SCMXVFObgHVbmNA4zMeaa7J1IexFXzsrwWcDFX/UzFLUFLInaciqHcad6iAnBe1ya7w9yrmnhyk19w5CqfEiLBYrpPLnlAHmzw4t7EXpNhgZodNOcc5OoVIKE6vwXQDM3XM8JYLPjLBbZfxYcb1JJhTPg7fPFLO+8yohECb6xN6BRKaHX/3JDOhOFiGeZdBS6giKdAcBucieD+2g+7H/B7ey/ibMGtoi7ZILTZzylHGeo5/uOGmAevBOOMWi/i/ulCbYXu/htp+EPtVfD1jLdCsWcvlcXBDK8lPU3IIKto9qWvuHLFax0L/yOLHZjI8GsP3rInY/qYf4u4y6yJjQ/FQgvGhmpnjKt+oYnfaP21ROHK9YNxRQHmSy2LUyI36b3G7ABzoVmpkwlXbnVWhEN0ZFLbF7db/D54sdmKtVAG3MlHV012HRfjhi4BY9XTYGjW0K23c1c3Mv6Se+gUImomFcn9LXjf4j5pN943UWzqj/LS011zeY4BCXpR9xcAkfI85XcNq+hL+ITm1E0i99kwHjy9YhsoRh6ElPkfSIg9PgzmJgMhWELV6cNIfkwwHFChgB+xjFP/g+VpwnwTm079vHzAQ3BcqZv2vtx7JZhIdSrVSpOEGjX8O4P97wUQuloaLDC1Zvu+MCuzhG+Vh/w89at9Ou+4T9ZQ1oZmrOCaAflDv3MlHk1zr1WnUJupC8RY2GB//Bbdq45w/PJSfEF+c+zmd6iokMZbXiLdT+WnNLOnYfprxQ5DfVVgqjyLvyUOv0HWQOOvr+7a3Nyi/HUnXsyuZ67uguKFgCBEte63s53fwCiMWDBzFXG8MYkv5e/yRAFxonnua1LTYUC4eKfWaqpMru4cLfOr0VeO7Qf5+TvC71Sog/LyZGkNBMwnnfKPVoPUatUl0zsgsnXBMILO5jBGqgUS8LlKcP+v59zcP9rs8/7n7WjqXxmgbmHvXiu/H/7X8gaImQQcswe2Esi6qNyg4Gu62ZHqOSkFFq52Vrx5fnU8Rp7K948CS2Wcexq2KdPqsCstKfBxywHxDKwjPziqvRWqPv+lpLWqbKB2ya06pt2MmuJVl7/pLFPPn0J/qNcnQ6IItZ+d6pMrMfqkj2ZffsozrckKDmBfeclNKZS1P2a+KXw4h/7sejVufO/LmfS7/GqqD2yRtf5CxLGm/LMUskY471Q+uWeqc9gzFTGUKl8/xd0hFObt4tozJopFkdScqCSwMduyE3MfwFlS/aH/tyCtLBB0K54GRZMRV9/YO+56/f3Z2zJJ4Xz3Sq7RGQxkeIp6uN2HJRRlvExQq9+c2khpNshwP9iCPVo2i9XP60ONyV8mneXJF/8awnrmLzwdSmPV3pVxOjkL930kSIsq4G0Xg58QnHQCPfbMnaTGsoI5eyC5EH+OQfiTeM3mAgft966lsmo3mBovaG3geDCo1FGt6yEPoz4TWDy6QUl2WT4Nf8dp+by00zUekZ2G8KYfZ0GXSX+z3nDkjFiV21rA1QYNZGHzyRA66Qn7ZVcFjg1yzTSYBjznSUdGiOnHyEVJDPL/DnDqkX5GsVnMFgi0A7dnTCvjJ2jjMHsdjNDo8Y4Qo49+q7dAHq328uDTGux9a/hO4fYgiolr5RJ6lBFhSr3SfoynmuvDN7tJK7WAyXynN7ZtxgasOOshgdbkBDPzHZ3YxljlKLjHsfVaIdl/NdPXXqPl/nBU3T0JI82SIM9RvpkN77SRGR2Z/l64gclCqflq8IrLj5xonuHy0V+MmPAOY5eB1rQli2GV5BNSW5K9AtPyVP3Bca9QPDgfva8MKmD+NtpOlY/o29ONeHBm87KPdYYrNrhkuNs3Mj8gnsBBBkiOhFnk0c2OXyUtb19Eu9Ms6hcJcXzv7gPKOJS0rbwGrBDl0XSFLi+4h9oR8f7p84H07MhiaJmhH0w+qe6RRbwWYI+rLgxdu/WTudN0tNZi2nZ3Y3eqNtEjFuIs3Nk4KV45xoalz2fS5gbsw6yH59OlbtcdNvHNyQ4R+627//xMAPzakL79wufjtzEbbJPXWPG8SMoLmCKcf5jO4OozZ0WC2wDg1fl/5G1NhZk58QJJjlNkWPNNRwbJ9ThX0NdfoSVzk9sRZ3PjVldClhWHmKKe3aYG/b28c1mHD/Lgy3tt8fYFuaLuJcU/qSzhUgD3J4xnkUFmiluR/43C+PwfH3x6rxPPS/YBmUyDXVORj1nbOAtROqLDrj5iLklLoC4RojmZYpLenSiPbagI+s0y6SQgilCMep+6uHbD3afkjMNL+YKyt9s++MH0WZ5qF05sJCaG59WYqSp8j/nxppbEIOGdJPv6ZuASyYFdqG21GMXLOQPLX26gtKHfGfclid7j9SPYacDV8IOR5Hpnq+E80KLhRZ4H4M7WdATyhc741EgfclVkHn1nX7Nw73e5hAXKDYg+ftiSwW23tFSw/xfmrV7aOKw+MJg8ATk+vivthOEPzwtyKfrvrDtJC8fmZNVJwQJgLQs9gsPKDTAqT50xGTDs3PpY+OUVlnb588ZOrIX6tcLhKUEMJmXczesNTNT6Y2q4Dnzpp838CuIM9Dyg8cvyzq89tzs1vXQA80WlMuQ66rx7hjfj/ynDB/EYuSLzXPy5gf1MZQcApHON/3avsnsYwTZnSkiB8SsrI/3COxgLrFUC+T6ZpSlRb3LBiBylIE2kFdOvvyiZpWWnGeg/RLtwyNdTCWmP5WdrDR5qLVd+KeOqk333Kmcfq1sjMCTx97oL2TsTUO+0IzUY24SFvxXm5cKBzDFbS62cQvOPJzDASMaH+zS4QJ/laWigLTcGPkhrU1MIsZxoZBrT8b7H79OgNgWXJrQfWbB+pKCPD/IKFJiftINqFqkYgLLFKb2gjYRUY4ncTLQpd4ZU11210TJy39DkiI3Iti0A2oU3f2Xh/eYiLKePHv1Eq2JpGb51CF/EwqzH/LJ4/rfgVkhJDsGzpk+9By4EEKH0FYC8a3+SKJqDDT1H6Aj/fEUpQWGrr/RSxDFDongyVf8PfM850SngzYk939d3p/sRidImn6o3JqNMNQ382rBH8TxxI9FqhuZGQKXkAYbqvOG4qduqwIhh2iKvdWDqdShZHfEdwpw609/gzhq4IMLQyx9BhML8tOdsB1517Q/DQwj+DPMnZG43/x5yD/nG+AotqZ4bl1E3ZCF1fo6LmDFcsdWK1GwWIaMKk4lU5HmqvPCSt1gAVZSgbwgMskqt3pAjETE5NlAJhkUtRIpyJlb2Utgj67EudzJo4NbYfeQENKILmC6+80PyUVqRbMeuP1oXmlZ+mN+3q/LY24WVZrVn8kLtTUsDu1gH3E7mZLITs5BcNO5Y89499uQYZfGeC3rv5MdJvvvV9hdCyKMOvkzzzjiTwk8wokmFWd2UUls1ik2Q51+tt31MS1toNOxqEW09iPzzTxZF5dsIicXKf8Asskv16d2H+YVTV5npQ8sFn1IA0thGljAsv6LcmlHS06yuJKbNjUtSVpDPWxSH6DpZEI+Ux6YSrLWy033JAiVUDR8V1mbdvfpOdJngA6C7ymmg/nE6DWBhEGQl2wekdOgI2GA1yMRHpccHYsPMe/Vfh1pRb0wx6dJvKMUPgllMnsrFjgRjzZvPGNy1pz/rntSaVpmO3H8RsUwUeZA+5h4e1CbLJ+DX2f+OpkdJQQvsUnWvs6PPXxjPo2tSn/BWV/FNghYyynWL+Cq4HTAu74j6d2iRPDzGD+FQ3uQ2uQKxeEkALF3MNaqRMHXOJxhnwpqBbPVHobmHDB+HpP+cPtzyzqaC0ucumwA1OeLN/LzIXWthkMKlf415fr0TbIiyaIQO754qpLQ+WbdW+VQwUq54UZqwAWc9NxPay7V+TSFDPAZHcI6p50CS1MS+kPZ+dH660EXY6kAQlDJALuacEI4xR0pNWARjVPT7551id3QJZxWSIO/pvlrRjBW87yuaYEV91s2ua1yaojLDbp8y8jEv+FJ2wmVHmvNu9/KvB5RMcY9UxohbHgWaj1DB5VwFirisqF/bikIKE9acTFJ/15MS6R98z8qb6Ps6BefrVlKKvUQtVeyqEDpzNcB9rbXWh6u7EDqKAD8Az3nyvuslwHEK6jKoQNbf2kKdqVfT9VdnksaGbOugap/7I/4hspzjwlPQ1ju4FVEilav/mEGDexN4rnpO2ATQe3W96IqA0Jp7lgARzzD/AlSa/dskwd8liOBp/UzcETyrUKa3gkqG5WADv7kiY0yFquJ/83Bb774kYQbXCZShZtzTIvCbx+lXV8hROeK3VBPxVEQAZYAXZfU3/hIQ2A9/M25n6iRNY73rKeoFZlOXMioeBseAvfbYb54IAoRuDCNSODphZGskqzdFUNDdap38a5TqxWAhWq/OaiOiMAKjSd7mMsfDHcr7c6289hFNUdmY/h57dOEFr+VvrnplPFyVa9d3V22YfSgj2tRZ20nr7JLZDTzxtI6a+swnUGfuyJ9gYXeX+wEFT/76zQg8BEyDBHjdBBP5qGWwP6DTG0pESB/ceeuWqkJ/nA23bYS12H+h9i+PilVvzioeOXnY4ExdB/6BfF1g+2h0QWwAA9AtnLOBd4a9EELpB7iEoopZIheYcdSMZe8ZfcYjfSYni13WtLfWPvqA6cyCtTACIllVE6bJlHvSGkoSt/c/pPwI5Fu5qV1wRJmpObB5FT8yT69CnrYLVthxTrAtG4DWeP0WpJk+V+PKSkw/orqnITurjt1l9wTt3yu4IPlnjzoUkanXrXg/M0T7Za7avjS+NmgERG4ihc+yuSPXy2FhXVdWXLaF7LF/ulCgmsgim7SYE3HFNQiFBmFKnIxm8lcCsx3XrZpJ92i+poxKiUMX2tY9SuDIa1q5EZUyoHAvEPxygBrFLuS4QLn8pP/xVm6gG2WlZ+u14LRE6C6rBmxIed+819EgRmo0SegAcQTveCvUvpaGGIAAAAAAAJVUp94CfmSnFpagNl5aOwln14uetlruhve+Er6lKSBPDtCVzlmlqTcG++JWCRNA9ULJqZHbTXZ+P4HKDuZOZy0SmSoiu/cYgLOzaigAAAAAAA==";

// react/Icon.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function Icon({ name, size, fill, className, label }) {
  return /* @__PURE__ */ jsx(
    "svg",
    {
      className: cx("td-icon", size && `td-icon--${size}`, fill && "td-icon--fill", className),
      viewBox: "0 0 24 24",
      role: label ? "img" : void 0,
      "aria-label": label,
      "aria-hidden": label ? void 0 : true,
      focusable: "false",
      dangerouslySetInnerHTML: { __html: (label ? `<title>${label}</title>` : "") + ICONS[name] }
    }
  );
}
function Logo({ product, tagline, href = "#/" }) {
  return /* @__PURE__ */ jsxs("a", { className: "td-logo", href, children: [
    /* @__PURE__ */ jsx("img", { className: "td-logo__mark", src: logo_default, alt: "", width: 38, height: 38 }),
    /* @__PURE__ */ jsxs("span", { className: "td-logo__text", children: [
      /* @__PURE__ */ jsxs("span", { className: "td-logo__name", children: [
        "TDShift ",
        /* @__PURE__ */ jsx("em", { children: product })
      ] }),
      tagline && /* @__PURE__ */ jsx("span", { className: "td-logo__tagline", children: tagline })
    ] })
  ] });
}

// react/Feedback.tsx
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
function Spinner({ className }) {
  return /* @__PURE__ */ jsx2("span", { className: cx("td-spinner", className), role: "presentation" });
}
function Skeleton({ className, style }) {
  return /* @__PURE__ */ jsx2("div", { className: cx("td-skeleton", className), style, "aria-hidden": "true" });
}
var ALERT_ICON = { info: "info", success: "check", error: "alert", warning: "alert" };
function Alert({ kind = "info", children }) {
  return /* @__PURE__ */ jsxs2("div", { className: `td-alert td-alert--${kind}`, role: kind === "error" ? "alert" : "status", children: [
    /* @__PURE__ */ jsx2(Icon, { name: ALERT_ICON[kind] }),
    /* @__PURE__ */ jsx2("span", { children })
  ] });
}
function Badge({ tone, children }) {
  return /* @__PURE__ */ jsx2("span", { className: cx("td-badge", tone && `td-badge--${tone}`), children });
}
function Avatar({ name, size }) {
  return /* @__PURE__ */ jsx2("span", { className: cx("td-avatar", size && `td-avatar--${size}`), "aria-hidden": "true", children: (name.trim()[0] ?? "?").toUpperCase() });
}
function Steps({ steps, label = "C\xE1c b\u01B0\u1EDBc" }) {
  return /* @__PURE__ */ jsx2("ol", { className: "td-steps", "aria-label": label, children: steps.map((s, i) => /* @__PURE__ */ jsxs2("li", { "data-state": s.state, "aria-current": s.state === "current" ? "step" : void 0, children: [
    /* @__PURE__ */ jsx2("span", { className: "td-steps__dot", children: s.state === "done" ? /* @__PURE__ */ jsx2(Icon, { name: "check", size: "sm" }) : i + 1 }),
    s.label
  ] }, s.label)) });
}

// react/Button.tsx
import { Fragment, jsx as jsx3, jsxs as jsxs3 } from "react/jsx-runtime";
var classes = (p, extra) => cx("td-btn", `td-btn--${p.variant ?? "outline"}`, p.size && `td-btn--${p.size}`, p.block && "td-btn--block", p.pill && "td-btn--pill", extra);
function Inner({ icon, iconEnd, loading, children }) {
  return /* @__PURE__ */ jsxs3(Fragment, { children: [
    loading ? /* @__PURE__ */ jsx3(Spinner, {}) : icon && /* @__PURE__ */ jsx3(Icon, { name: icon }),
    children !== void 0 && /* @__PURE__ */ jsx3("span", { children }),
    iconEnd && !loading && /* @__PURE__ */ jsx3(Icon, { name: iconEnd })
  ] });
}
function Button({ variant, size, block, pill, icon, iconEnd, loading, children, className, type = "button", disabled, ...rest }) {
  return /* @__PURE__ */ jsx3("button", { ...rest, type, disabled: disabled || loading, "aria-busy": loading || void 0, className: classes({ variant, size, block, pill }, className), children: /* @__PURE__ */ jsx3(Inner, { icon, iconEnd, loading, children }) });
}
function ButtonLink({ variant, size, block, pill, icon, iconEnd, children, className, ...rest }) {
  return /* @__PURE__ */ jsx3("a", { ...rest, className: classes({ variant, size, block, pill }, className), children: /* @__PURE__ */ jsx3(Inner, { icon, iconEnd, children }) });
}
function IconButton({ icon, label, tone = "plain", className, type = "button", ...rest }) {
  return /* @__PURE__ */ jsx3("button", { ...rest, type, "aria-label": label, title: label, className: cx("td-icon-btn", tone !== "plain" && `td-icon-btn--${tone}`, className), children: /* @__PURE__ */ jsx3(Icon, { name: icon }) });
}
function LinkButton({ icon, danger, children, className, type = "button", ...rest }) {
  return /* @__PURE__ */ jsxs3("button", { ...rest, type, className: cx("td-link-btn", danger && "td-link-btn--danger", className), children: [
    children,
    icon && /* @__PURE__ */ jsx3(Icon, { name: icon })
  ] });
}

// react/Surface.tsx
import { jsx as jsx4, jsxs as jsxs4 } from "react/jsx-runtime";
function Card({ tone = "default", title, className, children, ...rest }) {
  return /* @__PURE__ */ jsxs4("section", { ...rest, className: cx("td-card", tone !== "default" && `td-card--${tone}`, className), children: [
    title && /* @__PURE__ */ jsx4("h3", { className: "td-card__title", children: title }),
    children
  ] });
}
function SectionHeader({ icon, title, action, as: Tag = "h2" }) {
  return /* @__PURE__ */ jsxs4("div", { className: "td-section-head", children: [
    /* @__PURE__ */ jsxs4(Tag, { className: "td-section-head__title", children: [
      icon && /* @__PURE__ */ jsx4(Icon, { name: icon, fill: icon === "shirt" || icon === "palette" }),
      title
    ] }),
    action
  ] });
}
function PageTitle({ title, sub, action }) {
  return /* @__PURE__ */ jsxs4("header", { children: [
    /* @__PURE__ */ jsxs4("div", { className: "td-row td-row--between", children: [
      /* @__PURE__ */ jsx4("h1", { className: "td-page-title", children: title }),
      action
    ] }),
    sub && /* @__PURE__ */ jsx4("p", { className: "td-page-sub", children: sub })
  ] });
}
function EmptyState({ icon, title, children, action }) {
  return /* @__PURE__ */ jsxs4("div", { className: "td-empty", children: [
    /* @__PURE__ */ jsx4("span", { className: "td-empty__icon", children: /* @__PURE__ */ jsx4(Icon, { name: icon, size: "lg" }) }),
    /* @__PURE__ */ jsx4("p", { className: "td-empty__title", children: title }),
    children && /* @__PURE__ */ jsx4("p", { children }),
    action
  ] });
}
function KeyValue({ label, children }) {
  return /* @__PURE__ */ jsxs4("p", { className: "td-kv", children: [
    /* @__PURE__ */ jsx4("span", { children: label }),
    /* @__PURE__ */ jsx4("b", { children })
  ] });
}
function Features({ items }) {
  return /* @__PURE__ */ jsx4("section", { className: "td-features", "aria-label": "\u0110i\u1EC3m n\u1ED5i b\u1EADt", children: items.map((f) => /* @__PURE__ */ jsxs4("div", { children: [
    /* @__PURE__ */ jsx4(Icon, { name: f.icon }),
    f.title,
    /* @__PURE__ */ jsx4("small", { children: f.note })
  ] }, f.title)) });
}

// react/Form.tsx
import { useId } from "react";
import { jsx as jsx5, jsxs as jsxs5 } from "react/jsx-runtime";
function Field({ label, hint, error, children, htmlFor }) {
  return /* @__PURE__ */ jsxs5("div", { className: cx("td-field", error ? "td-field--error" : false), children: [
    /* @__PURE__ */ jsx5("label", { className: "td-label", htmlFor, children: label }),
    children,
    error ? /* @__PURE__ */ jsx5("span", { className: "td-field__error", children: error }) : hint && /* @__PURE__ */ jsx5("span", { className: "td-hint", children: hint })
  ] });
}
function Input({ className, ...rest }) {
  return /* @__PURE__ */ jsx5("input", { ...rest, className: cx("td-input", className) });
}
function Textarea({ className, ...rest }) {
  return /* @__PURE__ */ jsx5("textarea", { ...rest, className: cx("td-textarea", className) });
}
function Select({ className, children, ...rest }) {
  return /* @__PURE__ */ jsx5("select", { ...rest, className: cx("td-select", className), children });
}
function Segmented({ options, value, onChange, label }) {
  return /* @__PURE__ */ jsx5("div", { className: "td-segmented", role: "group", "aria-label": label, children: options.map((o) => /* @__PURE__ */ jsxs5("button", { type: "button", "aria-pressed": o.value === value, onClick: () => onChange(o.value), children: [
    o.label,
    o.note && /* @__PURE__ */ jsx5("small", { children: o.note })
  ] }, o.value)) });
}
function Disclosure({ icon, title, note, children, defaultOpen }) {
  return /* @__PURE__ */ jsxs5("details", { className: "td-disclosure", open: defaultOpen, children: [
    /* @__PURE__ */ jsxs5("summary", { children: [
      icon && /* @__PURE__ */ jsx5(Icon, { name: icon }),
      /* @__PURE__ */ jsx5("span", { children: title }),
      note && /* @__PURE__ */ jsx5("span", { className: "td-muted", children: note }),
      /* @__PURE__ */ jsx5(Icon, { name: "chevron", className: "td-disclosure__chev" })
    ] }),
    children
  ] });
}
function useFieldId(prefix = "f") {
  return `${prefix}-${useId().replace(/:/g, "")}`;
}
function Slider({ label, value, onChange, min = 0, max = 1, step = 0.01, format, ends }) {
  const id = useFieldId("sl");
  return /* @__PURE__ */ jsxs5("div", { className: "td-slider", children: [
    /* @__PURE__ */ jsxs5("div", { className: "td-slider__top", children: [
      /* @__PURE__ */ jsx5("label", { className: "td-label", htmlFor: id, children: label }),
      /* @__PURE__ */ jsx5("output", { htmlFor: id, children: format ? format(value) : value })
    ] }),
    /* @__PURE__ */ jsx5("input", { id, type: "range", min, max, step, value, onChange: (e) => onChange(Number(e.target.value)) }),
    ends && /* @__PURE__ */ jsxs5("div", { className: "td-slider__ends", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsx5("span", { children: ends[0] }),
      /* @__PURE__ */ jsx5("span", { children: ends[1] })
    ] })
  ] });
}
function ColorPicker({ value, onChange, swatches, label }) {
  return /* @__PURE__ */ jsxs5("div", { className: "td-colors", role: "group", "aria-label": label, children: [
    swatches.map((c) => /* @__PURE__ */ jsx5("button", { type: "button", className: "td-color", style: { background: c }, "aria-pressed": c.toLowerCase() === value.toLowerCase(), "aria-label": c, onClick: () => onChange(c) }, c)),
    /* @__PURE__ */ jsxs5("label", { className: "td-color-custom", title: "M\xE0u kh\xE1c", style: swatches.some((c) => c.toLowerCase() === value.toLowerCase()) ? void 0 : { background: value, borderStyle: "solid" }, children: [
      /* @__PURE__ */ jsx5(Icon, { name: "plus", size: "sm" }),
      /* @__PURE__ */ jsx5("input", { type: "color", value, onChange: (e) => onChange(e.target.value), "aria-label": `${label}: m\xE0u kh\xE1c` })
    ] })
  ] });
}

// react/Overlay.tsx
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { jsx as jsx6, jsxs as jsxs6 } from "react/jsx-runtime";
function useModal(open, onClose) {
  const panel = useRef(null);
  useEffect(() => {
    if (!open) return;
    const before = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      before?.focus?.();
    };
  }, [open, onClose]);
  return panel;
}
function Sheet({ open, onClose, title, children, footer }) {
  const panel = useModal(open, onClose);
  if (!open) return null;
  return createPortal(
    /* @__PURE__ */ jsx6("div", { className: "td-sheet-backdrop", onMouseDown: (e) => e.target === e.currentTarget && onClose(), children: /* @__PURE__ */ jsxs6("div", { className: "td-sheet", role: "dialog", "aria-modal": "true", "aria-label": typeof title === "string" ? title : void 0, tabIndex: -1, ref: panel, children: [
      /* @__PURE__ */ jsxs6("div", { className: "td-sheet__head", children: [
        /* @__PURE__ */ jsx6("h2", { className: "td-sheet__title", children: title }),
        /* @__PURE__ */ jsx6(IconButton, { icon: "x", label: "\u0110\xF3ng", onClick: onClose })
      ] }),
      /* @__PURE__ */ jsx6("div", { className: "td-sheet__body", children }),
      footer && /* @__PURE__ */ jsx6("div", { className: "td-sheet__foot", children: footer })
    ] }) }),
    document.body
  );
}
function ImageViewer({ src, alt, onClose, actions }) {
  const panel = useModal(Boolean(src), onClose);
  if (!src) return null;
  return createPortal(
    /* @__PURE__ */ jsxs6("div", { className: "td-viewer", role: "dialog", "aria-modal": "true", "aria-label": alt, tabIndex: -1, ref: panel, onMouseDown: (e) => e.target === e.currentTarget && onClose(), children: [
      /* @__PURE__ */ jsx6(IconButton, { icon: "x", label: "\u0110\xF3ng", onClick: onClose, className: "td-viewer__close" }),
      /* @__PURE__ */ jsx6("img", { src, alt }),
      actions
    ] }),
    document.body
  );
}
function AccountMenu({ name, email, items }) {
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  useEffect(() => {
    if (!open) return;
    const close = (e) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !root.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);
  return /* @__PURE__ */ jsxs6("div", { className: "td-menu", ref: root, children: [
    /* @__PURE__ */ jsx6("button", { type: "button", className: "td-icon-btn", "aria-haspopup": "menu", "aria-expanded": open, "aria-label": `T\xE0i kho\u1EA3n: ${email}`, onClick: () => setOpen((v) => !v), children: /* @__PURE__ */ jsx6(Avatar, { name: name || email }) }),
    open && /* @__PURE__ */ jsxs6("div", { className: "td-menu__panel", role: "menu", children: [
      /* @__PURE__ */ jsxs6("div", { className: "td-menu__head", children: [
        name && /* @__PURE__ */ jsx6("b", { children: name }),
        /* @__PURE__ */ jsx6("span", { children: email })
      ] }),
      items.map(
        (it) => it.postTo ? /* @__PURE__ */ jsx6("form", { method: "post", action: it.postTo, children: /* @__PURE__ */ jsxs6("button", { type: "submit", role: "menuitem", className: `td-menu__item${it.danger ? " td-menu__item--danger" : ""}`, children: [
          /* @__PURE__ */ jsx6(Icon, { name: it.icon }),
          it.label
        ] }) }, it.label) : /* @__PURE__ */ jsxs6("a", { role: "menuitem", className: "td-menu__item", href: it.href, ...it.external ? { target: "_blank", rel: "noopener" } : {}, onClick: () => setOpen(false), children: [
          /* @__PURE__ */ jsx6(Icon, { name: it.icon }),
          it.label,
          it.external && /* @__PURE__ */ jsx6(Icon, { name: "external", size: "sm", className: "td-muted" })
        ] }, it.label)
      )
    ] })
  ] });
}

// react/Toast.tsx
import { createContext, useCallback, useContext, useRef as useRef2, useState as useState2 } from "react";
import { jsx as jsx7, jsxs as jsxs7 } from "react/jsx-runtime";
var ToastContext = createContext(() => {
});
function ToastProvider({ children }) {
  const [toasts, setToasts] = useState2([]);
  const seq = useRef2(0);
  const show = useCallback((text) => {
    const id = ++seq.current;
    setToasts((list) => [...list.slice(-2), { id, text }]);
    setTimeout(() => setToasts((list) => list.filter((t) => t.id !== id)), 3500);
  }, []);
  return /* @__PURE__ */ jsxs7(ToastContext.Provider, { value: show, children: [
    children,
    /* @__PURE__ */ jsx7("div", { className: "td-toast-region", role: "status", "aria-live": "polite", children: toasts.map((t) => /* @__PURE__ */ jsx7("div", { className: "td-toast", children: t.text }, t.id)) })
  ] });
}
var useToast = () => useContext(ToastContext);

// react/AppShell.tsx
import { useEffect as useEffect2, useState as useState3 } from "react";
import { jsx as jsx8, jsxs as jsxs8 } from "react/jsx-runtime";
function AppShell({ product, tagline, nav, end, children }) {
  const [scrolled, setScrolled] = useState3(false);
  useEffect2(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = (place) => nav.map((n) => /* @__PURE__ */ jsxs8("a", { href: n.href, "aria-current": n.current ? "page" : void 0, children: [
    /* @__PURE__ */ jsx8(Icon, { name: n.icon }),
    n.label
  ] }, `${place}-${n.href}`));
  return /* @__PURE__ */ jsxs8("div", { className: "td-app", children: [
    /* @__PURE__ */ jsx8("header", { className: cx("td-header", scrolled && "is-scrolled"), children: /* @__PURE__ */ jsxs8("div", { className: "td-header__inner", children: [
      /* @__PURE__ */ jsx8(Logo, { product, tagline, href: nav[0]?.href ?? "#/" }),
      /* @__PURE__ */ jsx8("nav", { className: "td-header__nav", "aria-label": "\u0110i\u1EC1u h\u01B0\u1EDBng ch\xEDnh", children: links("top") }),
      /* @__PURE__ */ jsx8("div", { className: "td-header__end", children: end })
    ] }) }),
    /* @__PURE__ */ jsx8("main", { className: "td-main", children }),
    /* @__PURE__ */ jsx8("nav", { className: "td-tabbar", "aria-label": "\u0110i\u1EC1u h\u01B0\u1EDBng", children: links("bottom") })
  ] });
}

// react/Tile.tsx
import { useState as useState4 } from "react";
import { jsx as jsx9, jsxs as jsxs9 } from "react/jsx-runtime";
function SelectableTile({ src, alt, selected, onToggle, action, className }) {
  return /* @__PURE__ */ jsxs9(
    "div",
    {
      className: cx("td-tile", className),
      role: "button",
      tabIndex: 0,
      "aria-pressed": selected,
      "aria-label": alt,
      onClick: (e) => !e.target.closest(".td-tile__action") && onToggle(),
      onKeyDown: (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onToggle();
        }
      },
      children: [
        /* @__PURE__ */ jsx9("img", { src, alt: "", loading: "lazy" }),
        /* @__PURE__ */ jsx9("span", { className: "td-tile__check", children: /* @__PURE__ */ jsx9(Icon, { name: "check" }) }),
        action && /* @__PURE__ */ jsx9("span", { className: "td-tile__action", children: action })
      ]
    }
  );
}
function useFileDrop(onFiles) {
  const [over, setOver] = useState4(false);
  return {
    over,
    props: {
      onDragOver: (e) => {
        e.preventDefault();
        setOver(true);
      },
      onDragLeave: () => setOver(false),
      onDrop: (e) => {
        e.preventDefault();
        setOver(false);
        onFiles([...e.dataTransfer.files]);
      }
    }
  };
}
function AddTile({ label, onClick, onFiles, icon = "plus", className }) {
  const drop = useFileDrop(onFiles ?? (() => {
  }));
  return /* @__PURE__ */ jsxs9("button", { type: "button", className: cx("td-tile", "td-tile--add", drop.over && "is-dragover", className), onClick, ...onFiles ? drop.props : {}, children: [
    /* @__PURE__ */ jsx9(Icon, { name: icon }),
    /* @__PURE__ */ jsx9("span", { children: label })
  ] });
}
function Dropzone({ title, hint, icon = "upload", onClick, onFiles }) {
  const drop = useFileDrop(onFiles);
  return /* @__PURE__ */ jsxs9("button", { type: "button", className: cx("td-dropzone", drop.over && "is-dragover"), onClick, ...drop.props, children: [
    /* @__PURE__ */ jsx9(Icon, { name: icon, size: "xl" }),
    /* @__PURE__ */ jsx9("b", { children: title }),
    hint && /* @__PURE__ */ jsx9("small", { children: hint })
  ] });
}

// react/Commerce.tsx
import { useRef as useRef3, useState as useState5 } from "react";
import { Fragment as Fragment2, jsx as jsx10, jsxs as jsxs10 } from "react/jsx-runtime";
var vnd = new Intl.NumberFormat("vi-VN");
var formatPrice = (n) => `${vnd.format(n)} \u20AB`;
function Price({ value }) {
  return /* @__PURE__ */ jsx10("span", { className: "td-price", children: formatPrice(value) });
}
function ProductCard({ image, name, price, meta, badge, corner, selected, onClick }) {
  const body = /* @__PURE__ */ jsxs10(Fragment2, { children: [
    /* @__PURE__ */ jsxs10("span", { className: "td-product__media", children: [
      /* @__PURE__ */ jsx10("img", { src: image, alt: "", loading: "lazy" }),
      badge && /* @__PURE__ */ jsx10("span", { className: "td-product__badge", children: badge }),
      corner && /* @__PURE__ */ jsx10("span", { className: "td-product__corner", children: corner })
    ] }),
    /* @__PURE__ */ jsxs10("span", { className: "td-product__body", children: [
      /* @__PURE__ */ jsx10("span", { className: "td-product__name", children: name }),
      /* @__PURE__ */ jsx10(Price, { value: price }),
      meta && /* @__PURE__ */ jsx10("span", { className: "td-product__meta", children: meta })
    ] })
  ] });
  return onClick ? /* @__PURE__ */ jsx10("button", { type: "button", className: "td-product", onClick, "aria-pressed": selected === void 0 ? void 0 : selected, "aria-label": `${name}, ${formatPrice(price)}`, children: body }) : /* @__PURE__ */ jsx10("div", { className: "td-product", children: body });
}
function ProductGrid({ children }) {
  return /* @__PURE__ */ jsx10("div", { className: "td-product-grid", children });
}
function Tabs({ items, value, onChange, label }) {
  return /* @__PURE__ */ jsx10("div", { className: "td-tabs", role: "tablist", "aria-label": label, children: items.map((t) => /* @__PURE__ */ jsxs10("button", { type: "button", role: "tab", "aria-selected": t.value === value, onClick: () => onChange(t.value), children: [
    t.label,
    t.count !== void 0 && /* @__PURE__ */ jsx10("small", { children: t.count })
  ] }, t.value)) });
}
function ChoiceChips({ options, value, onChange, label }) {
  return /* @__PURE__ */ jsx10("div", { className: "td-chips", role: "group", "aria-label": label, children: options.map((o) => /* @__PURE__ */ jsx10("button", { type: "button", className: "td-chip", "aria-pressed": o === value, onClick: () => onChange(o), children: o }, o)) });
}
function ChipsInput({ value, onChange, placeholder, id, max = 20 }) {
  const [text, setText] = useState5("");
  const add = (raw) => {
    const parts = raw.split(",").map((s) => s.trim()).filter(Boolean);
    if (parts.length) onChange([.../* @__PURE__ */ new Set([...value, ...parts])].slice(0, max));
    setText("");
  };
  const onKey = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      add(text);
    } else if (e.key === "Backspace" && !text && value.length) onChange(value.slice(0, -1));
  };
  return /* @__PURE__ */ jsxs10("div", { className: "td-chips-input", children: [
    value.map((v) => /* @__PURE__ */ jsxs10("span", { className: "td-chip", children: [
      v,
      /* @__PURE__ */ jsx10("button", { type: "button", className: "td-chip__x", "aria-label": `Xo\xE1 ${v}`, onClick: () => onChange(value.filter((x) => x !== v)), children: /* @__PURE__ */ jsx10(Icon, { name: "x" }) })
    ] }, v)),
    /* @__PURE__ */ jsx10("input", { id, value: text, placeholder: value.length ? "" : placeholder, onChange: (e) => setText(e.target.value), onKeyDown: onKey, onBlur: () => text && add(text) })
  ] });
}
function ImageInput({ src, onFile, title = "T\u1EA3i \u1EA3nh l\xEAn", hint }) {
  const input = useRef3(null);
  const pick = () => input.current?.click();
  return /* @__PURE__ */ jsxs10("div", { className: cx("td-image-input"), children: [
    /* @__PURE__ */ jsx10("input", { ref: input, type: "file", accept: "image/jpeg,image/png,image/webp", hidden: true, onChange: (e) => {
      const f = e.target.files?.[0];
      if (f) onFile(f);
      e.target.value = "";
    } }),
    src ? /* @__PURE__ */ jsxs10(Fragment2, { children: [
      /* @__PURE__ */ jsx10("img", { src, alt: "" }),
      /* @__PURE__ */ jsx10(Button, { size: "sm", variant: "outline", icon: "swap", className: "td-image-input__change", onClick: pick, children: "\u0110\u1ED5i \u1EA3nh" })
    ] }) : /* @__PURE__ */ jsx10(Dropzone, { title, hint, icon: "image", onClick: pick, onFiles: (f) => f[0] && onFile(f[0]) })
  ] });
}
export {
  AccountMenu,
  AddTile,
  Alert,
  AppShell,
  Avatar,
  Badge,
  Button,
  ButtonLink,
  Card,
  ChipsInput,
  ChoiceChips,
  ColorPicker,
  Disclosure,
  Dropzone,
  EmptyState,
  Features,
  Field,
  Icon,
  IconButton,
  ImageInput,
  ImageViewer,
  Input,
  KeyValue,
  LinkButton,
  Logo,
  PageTitle,
  Price,
  ProductCard,
  ProductGrid,
  SectionHeader,
  Segmented,
  Select,
  SelectableTile,
  Sheet,
  Skeleton,
  Slider,
  Spinner,
  Steps,
  Tabs,
  Textarea,
  ToastProvider,
  cx,
  formatPrice,
  useFieldId,
  useFileDrop,
  useToast
};
